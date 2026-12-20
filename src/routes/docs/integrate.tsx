import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/integrate")({ ssr: true, head: () => docHead("integrate"), component: Page })

function Page() {
  return (
    <Doc slug="integrate">
      <InShort>
        <ul>
          <li>Your server calls OpenPing. OpenPing talks to WhatsApp for you.</li>
          <li>You can add contacts, send messages and campaigns, and answer chats.</li>
          <li>OpenPing cannot call your server yet. To get replies and results, your code asks for them.</li>
        </ul>
      </InShort>
      <Section title="How it fits together">
        <pre><code>{`Your app  →  your server  →  OpenPing API  →  WhatsApp  →  the person
                  ↑                │
                  └── your code asks for replies and results`}</code></pre>
        <ul>
          <li><strong>Your server</strong> keeps the token. A browser or phone app must never call OpenPing directly.</li>
          <li><strong>OpenPing</strong> keeps the WhatsApp connection, the waiting line, the opt-outs, the chats and the reports.</li>
          <li>Sending is not instant. OpenPing answers “queued”, and sends right after that.</li>
        </ul>
      </Section>
      <Section title="Before you start">
        <ul>
          <li><D to="connect-whatsapp">Connect your WhatsApp number</D>.</li>
          <li><D to="create-a-template">Make a template</D> for each message your app sends first, and wait until Meta approves it.</li>
          <li><D to="api" hash="make-a-token">Make a token</D>.</li>
          <li>Do you run OpenPing yourself? Set <code>INBOX_REPLIES_ENABLED=true</code> in <code>api/.env</code>. Without it, single messages are refused. To send files, also set <code>INBOX_MEDIA_ENABLED=true</code>.</li>
        </ul>
      </Section>
      <Section title="What to build">
        <table>
          <thead><tr><th>In your app</th><th>Call these methods, in this order</th></tr></thead>
          <tbody>
            <tr><td>Someone signs up</td><td><code>create_contact</code></td></tr>
            <tr><td>An order ships, a payment is due</td><td><code>create_contact</code>, <code>start_conversation</code>, <code>send</code> with a template</td></tr>
            <tr><td>You have an offer for many people</td><td><code>create_broadcast</code>, then <code>broadcast_report</code></td></tr>
            <tr><td>Someone writes to you</td><td><code>conversations</code> with unread on, <code>messages</code>, <code>send</code>, <code>read</code></td></tr>
            <tr><td>Someone turns off messages in your app</td><td><code>opt_out_contact</code></td></tr>
          </tbody>
        </table>
        <p>Full code for each one is in the <D to="api" hash="pick-your-language">guide for your language</D>.</p>
        <Callout kind="warn">Do not use <code>send_test</code> for real messages. They do not show in the inbox, and you cannot see if they arrived.</Callout>
      </Section>
      <Section title="What to save in your database">
        <table>
          <thead><tr><th>Save</th><th>Next to</th><th>Because</th></tr></thead>
          <tbody>
            <tr><td>The contact’s <code>id</code></td><td>Your customer</td><td>You need it to start a chat or send a campaign</td></tr>
            <tr><td>The chat’s <code>id</code></td><td>Your customer</td><td>You need it to send, and to see if a message arrived</td></tr>
            <tr><td>The <code>message_id</code></td><td>Your order</td><td>It finds the message again, so you do not send it twice</td></tr>
            <tr><td>The campaign’s <code>id</code> and its key</td><td>Your offer</td><td>The report needs the id. The key stops a double send</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="Fill in the blanks of a template">
        <p>Ask <code>list_sendable_templates</code> what a template needs. Then send the values like this:</p>
        <pre><code>{`{
  "body": { "1": "Priya", "2": "1042" },
  "buttons": { "0": "track/1042" },
  "header": { "media_id": "1234567890" }
}`}</code></pre>
        <ul>
          <li><strong>body</strong>: one value for each blank. If the template has names such as <code>{"{{order}}"}</code>, use the name in place of the number.</li>
          <li><strong>buttons</strong>: the end of a link button. The first button is 0.</li>
          <li><strong>header</strong>: the file, for a template with a picture, video or document. Get the <code>media_id</code> from <code>upload_media</code>.</li>
          <li>In a campaign, <code>contact.name</code> puts in each person’s own name. A column of an imported file works too, such as <code>contact.city</code>.</li>
        </ul>
        <p>Leave out the parts your template does not have.</p>
      </Section>
      <Section title="Import a big list">
        <p>Use <code>create_upload</code> with a <code>.csv</code> or <code>.xlsx</code> file. It needs a <code>name</code> and a <code>phone</code> column. The <D to="api" hash="pick-your-language">guide for your language</D> has the code. Without an SDK, the file is the body:</p>
        <pre><code>{`curl -X POST "$OPENPING_URL/contacts/uploads?file_name=people.csv" \\
  -H "Authorization: Bearer $OPENPING_TOKEN" \\
  --data-binary @people.csv`}</code></pre>
        <p>Ask <code>get_upload</code> until the status is <code>DONE</code>. Then give its id to <code>create_broadcast</code> as <code>upload_id</code>.</p>
        <ul>
          <li><strong>Numbers</strong>: write the country code too, such as <code>+91 1234000001</code>. Or put it in its own column, called <code>country_code</code>.</li>
          <li><strong>Other columns</strong>, such as <code>city</code>, can fill a blank: <code>contact.city</code>.</li>
          <li><strong>Other names</strong>: if your columns are called “Customer” and “Mobile”, send this text as <code>mapping</code>. <code>read_headers</code> gives you the column names of a file.</li>
        </ul>
        <pre><code>{`{"name": "Customer", "phone_number": "Mobile"}`}</code></pre>
      </Section>
      <Section title="What you cannot do yet">
        <table>
          <thead><tr><th>Not there yet</th><th>What to do now</th></tr></thead>
          <tbody>
            <tr><td>OpenPing calls your server when a reply or a result comes in (webhooks)</td><td>Ask every minute or so</td></tr>
            <tr><td>Send to a phone number in one call</td><td>Add the contact, start the chat, then send</td></tr>
            <tr><td>A key that stops double sends for single messages</td><td>Save the <code>message_id</code>. After a timeout, look in the chat first</td></tr>
            <tr><td>Change, delete or get one contact</td><td>Find it with <code>list_contacts</code> and <code>q</code></td></tr>
            <tr><td>A token with fewer rights</td><td>In the Enterprise Edition, make a <D to="team">person with a small role</D>, and make the token as that person</td></tr>
            <tr><td>Pipelines, contact fields, teams and billing in the SDKs</td><td>Use the app</td></tr>
            <tr><td>Typed answers</td><td>The SDKs give plain data. See <D to="api-fields">every field</D></td></tr>
          </tbody>
        </table>
      </Section>
    </Doc>
  )
}
