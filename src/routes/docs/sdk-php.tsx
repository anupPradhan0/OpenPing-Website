import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/sdk-php")({ ssr: true, head: () => docHead("sdk-php"), component: Page })

function Page() {
  return (
    <Doc slug="sdk-php">
      <InShort>
        <ul>
          <li>Install the SDK from GitHub. It is not on Packagist yet.</li>
          <li>Save two values: your OpenPing address and your token.</li>
          <li>The code parts below go in one file, one after the other.</li>
        </ul>
      </InShort>
      <Section title="Install">
        <p>You need: PHP 8.1 or newer, with curl, json and mbstring, and Composer.</p>
        <pre><code>{`git clone --branch v0.1.1 https://github.com/openping-in/OpenPing-SDK.git
composer config repositories.openping path ./OpenPing-SDK/php
composer require openping/openping`}</code></pre>
        <p>Run this in a folder that has a <code>composer.json</code>. Keep the <code>OpenPing-SDK</code> folder, because your project links to it.</p>
      </Section>
      <Section title="Save your address and token">
        <p>Put them in a file called <code>.env</code>. <D to="api" hash="make-a-token">Make a token</D> first.</p>
        <pre><code>{`OPENPING_URL=https://app.openping.in/api
OPENPING_TOKEN=op_pat_your_token`}</code></pre>
        <p>Use <D to="api" hash="your-address">your own address</D>. Add <code>.env</code> to <code>.gitignore</code>. You do not need any key from Meta.</p>
      </Section>
      <Section title="Connect">
        <p>Put this in <code>openping.php</code>.</p>
        <pre><code>{`<?php
require __DIR__ . '/vendor/autoload.php';

use GuzzleHttp\\Client;
use OpenPing\\Api\\AuthApi;
use OpenPing\\Api\\BroadcastsApi;
use OpenPing\\Api\\ContactsApi;
use OpenPing\\Api\\InboxApi;
use OpenPing\\ApiException;
use OpenPing\\Configuration;

$config = (new Configuration())
    ->setHost(getenv('OPENPING_URL'))
    ->setAccessToken(getenv('OPENPING_TOKEN'));

$http = new Client();
$contacts = new ContactsApi($http, $config);
$broadcasts = new BroadcastsApi($http, $config);
$inbox = new InboxApi($http, $config);

echo 'Signed in as ', (new AuthApi($http, $config))->me()->email, PHP_EOL;
echo 'Contacts: ', $contacts->listContacts(limit: 10)->total, PHP_EOL;`}</code></pre>
        <p>Run it:</p>
        <pre><code>{`set -a; . ./.env; set +a
php openping.php`}</code></pre>
        <Callout kind="done">You see how many contacts you have.</Callout>
      </Section>
      <Section title="Send one message">
        <p>For example, when an order ships. You need an <D to="create-a-template">approved template</D>. Here it is <code>order_shipped</code>, with this text: “Hi {"{{1}}"}, your order {"{{2}}"} is on the way.”</p>
        <pre><code>{`function findTemplate(BroadcastsApi $broadcasts, string $name): string
{
    foreach ($broadcasts->listSendableTemplates()->templates as $template) {
        if ($template->name === $name && $template->sendable) {
            return $template->id;
        }
    }
    throw new RuntimeException("No approved template called $name");
}

// If the number is already a contact, you get that contact back.
$contact = $contacts->createContact([
    'name' => 'Priya',
    'phone' => ['country_code' => '91', 'number' => '1234000001'],
])->contact;

$chatId = $inbox->startConversation(['contact_id' => $contact->id])->id;
$sent = $inbox->send($chatId, [
    'type' => 'template',
    'template_id' => findTemplate($broadcasts, 'order_shipped'),
    'variables' => ['body' => ['1' => 'Priya', '2' => '1042']],
]);`}</code></pre>
        <Callout kind="warn">This sends a real WhatsApp message. Try it with your own number. Do not repeat it after a timeout before you check the chat: the person can get it twice.</Callout>
      </Section>
      <Section title="Check if it arrived">
        <p>OpenPing sends in the background, so ask again after some seconds.</p>
        <pre><code>{`foreach ($inbox->messages($chatId)->messages as $message) {
    if ($message->id === $sent->message_id) {
        echo $message->state, PHP_EOL; // QUEUED, then SENT, DELIVERED, READ
    }
}`}</code></pre>
        <p>See <D to="api-reference" hash="message-states">all the states</D>.</p>
      </Section>
      <Section title="Send a campaign">
        <p>One template to many contacts. <code>contact.name</code> puts in each person’s own name.</p>
        <pre><code>{`$people = array_map(fn ($c) => $c->id, $contacts->listContacts(limit: 100)->contacts);

// A client of its own, so the key goes only with this request.
$once = new Client(['headers' => ['Idempotency-Key' => 'diwali-2026']]);
$campaign = (new BroadcastsApi($once, $config))->createBroadcast([
    'name' => 'Diwali offer',
    'template_id' => findTemplate($broadcasts, 'order_shipped'),
    'contact_ids' => $people,
    'variables' => ['body' => ['1' => 'contact.name', '2' => '1042']],
])->broadcast;

$report = $broadcasts->broadcastReport($campaign->id);
echo "$report->total $report->delivered_total $report->read_total", PHP_EOL;`}</code></pre>
        <Callout kind="tip">The <code>Idempotency-Key</code> stops a double send. If you repeat the call with the same key, you get the first campaign back. Use a new key for each new campaign. Here it goes in with a Guzzle client of its own.</Callout>
      </Section>
      <Section title="Read and answer chats">
        <p>Run this every minute or so. OpenPing cannot call your server yet, so your code has to ask.</p>
        <pre><code>{`foreach ($inbox->conversations(unread: true)->conversations as $chat) {
    $thread = $inbox->messages($chat->id);
    $new = array_filter($thread->messages, fn ($m) => $m->direction === 'IN' && $m->seq > $chat->read_seq);
    foreach ($new as $message) {
        echo $chat->phone, ' ', $message->content->text ?? '', PHP_EOL;
    }
    if ($new && $chat->can_reply) {
        $inbox->send($chat->id, ['type' => 'text', 'text' => 'Thanks! We will call you soon.']);
    }
    $inbox->read($chat->id, ['through_seq' => $thread->through_seq]);
}`}</code></pre>
        <p><code>can_reply</code> is true for 24 hours after the person’s last message. After that, send a template.</p>
      </Section>
      <Section title="Send a picture or file">
        <p>First upload the file, then send it. This works only while <code>can_reply</code> is true.</p>
        <pre><code>{`function sendFile(InboxApi $inbox, string $chatId, string $kind, string $path, string $caption = ''): void
{
    $asset = $inbox->upload($kind, new SplFileObject($path));
    $inbox->send($chatId, ['type' => $kind, 'asset_id' => $asset->id, 'text' => $caption]);
}

sendFile($inbox, $chatId, 'image', 'receipt.png', 'Your receipt');`}</code></pre>
        <p>The kind is <code>image</code>, <code>video</code>, <code>audio</code>, <code>document</code> or <code>sticker</code>. Audio and stickers have no caption. See <D to="api-fields" hash="files">the types and sizes</D>.</p>
      </Section>
      <Section title="Save files people send you">
        <p>A message with a file has <code>media</code>. When its state is <code>READY</code>, you can get the file. The SDK puts each file in the temp folder first.</p>
        <pre><code>{`foreach ($inbox->messages($chatId)->messages as $message) {
    if ($message->media && $message->media->state === 'READY') {
        $file = $inbox->download($message->media->id);
        copy($file->getPathname(), $message->media->id);
    }
}`}</code></pre>
        <Callout kind="warn"><code>media</code> also has a <code>filename</code>. The other person chose it, so do not use it as a path on your server. The code here uses the id.</Callout>
      </Section>
      <Section title="Import a contact file">
        <p>Use a <code>.csv</code> or <code>.xlsx</code> file with a <code>name</code> and a <code>phone</code> column. OpenPing reads it in the background, so wait until it is done.</p>
        <pre><code>{`function importContacts(ContactsApi $contacts, string $path): object
{
    $upload = $contacts->createUpload(basename($path), new SplFileObject($path))->upload;
    while ($upload->status === 'IMPORTING') {
        sleep(1);
        $upload = $contacts->getUpload($upload->id)->upload;
    }
    if ($upload->status !== 'DONE') {
        throw new RuntimeException("The import ended as $upload->status");
    }
    return $upload;
}

$peopleFile = importContacts($contacts, 'people.csv');
echo $peopleFile->contacts, ' contacts', PHP_EOL;`}</code></pre>
        <p>Other column names? See <D to="integrate" hash="import-a-big-list">Import a big list</D>.</p>
      </Section>
      <Section title="Plan, pause or stop a campaign">
        <p>This one goes to the people from the file, one day from now. A column such as <code>city</code> works in a template too: write <code>contact.city</code>.</p>
        <pre><code>{`$once = new Client(['headers' => ['Idempotency-Key' => 'new-year-2027']]);
$planned = (new BroadcastsApi($once, $config))->createBroadcast([
    'name' => 'New year offer',
    'template_id' => findTemplate($broadcasts, 'order_shipped'),
    'upload_id' => $peopleFile->id,
    'variables' => ['body' => ['1' => 'contact.name', '2' => '1042']],
    'scheduled_at' => date(DATE_ATOM, strtotime('+1 day')),
])->broadcast;

$broadcasts->pauseBroadcast($planned->id);
$broadcasts->cancelBroadcast($planned->id);`}</code></pre>
        <p><code>pauseBroadcast</code> stops it for now, and <code>retryBroadcast</code> continues it. <code>cancelBroadcast</code> stops it for good.</p>
        <Callout kind="warn">If you pause a planned campaign and then continue it, it starts right away. It does not wait for its time.</Callout>
      </Section>
      <Section title="Save a report as a file">
        <p>The CSV has one line for each person, with the result and the reason if it failed.</p>
        <pre><code>{`file_put_contents('report.csv', $broadcasts->exportBroadcast($campaign->id));`}</code></pre>
      </Section>
      <Section title="Make a template">
        <p>Meta must approve it before you can send it. That can take some minutes or a day.</p>
        <pre><code>{`$templates = new OpenPing\\Api\\TemplatesApi($http, $config);
$made = $templates->createTemplate([
    'name' => 'order_ready',
    'category' => 'UTILITY',
    'language' => 'en_US',
    'body' => ['text' => 'Hi {{1}}, your order {{2}} is ready.', 'examples' => ['Priya', '1042']],
    'buttons' => [[
        'type' => 'URL',
        'text' => 'See order',
        'url' => 'https://example.com/orders/{{1}}',
        'example' => 'https://example.com/orders/1042',
    ]],
])->template;
echo $made->status, PHP_EOL; // PENDING until Meta decides`}</code></pre>
        <p>Give one example for each blank. Read the state again later with <code>listTemplates</code>. If Meta says no, the reason is in <code>rejected_reason</code>. See <D to="api-fields" hash="templates">all the fields</D>.</p>
      </Section>
      <Section title="Stop messages to a person">
        <p>Use this when someone turns off messages in your app. Campaigns then skip them, and <code>send</code> gives the error 409.</p>
        <pre><code>{`$person = $contacts->listContacts(q: '1234000001')->contacts[0];
$contacts->optOutContact($person->id); // no more messages
$contacts->optInContact($person->id);  // allowed again`}</code></pre>
        <p>If they answer STOP in WhatsApp, OpenPing does this by itself. See <D to="opt-outs">Opt-outs</D>.</p>
      </Section>
      <Section title="Get all your contacts">
        <p>A list gives at most 200 rows at a time. Ask again until you have them all.</p>
        <pre><code>{`function allContacts(ContactsApi $contacts): Generator
{
    for ($offset = 0; ; $offset += 200) {
        $page = $contacts->listContacts(limit: 200, offset: $offset, order: 'asc');
        yield from $page->contacts;
        if ($offset + 200 >= $page->total) {
            return;
        }
    }
}

$count = 0;
foreach (allContacts($contacts) as $contact) {
    $count++;
}
echo $count, PHP_EOL;`}</code></pre>
      </Section>
      <Section title="Handle errors">
        <pre><code>{`try {
    $inbox->send($chatId, ['type' => 'text', 'text' => 'Hello']);
} catch (ApiException $error) {
    echo $error->getCode(), ' ', $error->getResponseBody(), PHP_EOL;
}`}</code></pre>
        <p><code>ApiException</code> has the status in <code>getCode()</code> and OpenPing’s answer in <code>getResponseBody()</code>. See <D to="api-reference" hash="errors">what each number means</D>.</p>
      </Section>
      <Section title="How names look">
        <table>
          <thead><tr><th>What</th><th>In PHP</th></tr></thead>
          <tbody>
            <tr><td>Method</td><td><code>createContact</code></td></tr>
            <tr><td>Field you send</td><td><code>template_id</code></td></tr>
            <tr><td>Answer</td><td>An object: <code>$answer-&gt;total</code></td></tr>
          </tbody>
        </table>
        <p>See <D to="api-reference">every method</D>, <D to="api-fields">every field</D>, or the <a href="https://github.com/openping-in/OpenPing-SDK/tree/main/php" target="_blank" rel="noreferrer">PHP source code</a>.</p>
      </Section>
    </Doc>
  )
}
