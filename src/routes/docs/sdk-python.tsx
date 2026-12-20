import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/sdk-python")({ ssr: true, head: () => docHead("sdk-python"), component: Page })

function Page() {
  return (
    <Doc slug="sdk-python">
      <InShort>
        <ul>
          <li>Install the SDK with <code>pip install openping</code>.</li>
          <li>Save two values: your OpenPing address and your token.</li>
          <li>The code parts below go in one file, one after the other.</li>
        </ul>
      </InShort>
      <Section title="Install">
        <p>You need: Python 3.11 or newer.</p>
        <pre><code>{`pip install openping`}</code></pre>
        <p>The package is on <a href="https://pypi.org/project/openping/" target="_blank" rel="noreferrer">PyPI</a>. To get a newer version later:</p>
        <pre><code>{`pip install --upgrade openping`}</code></pre>
        <Callout kind="tip">While the version starts with 0, a change in the second number can change how a method works. Read the <a href="https://github.com/openping-in/OpenPing-SDK/releases" target="_blank" rel="noreferrer">list of changes</a> before you update.</Callout>
      </Section>
      <Section title="Save your address and token">
        <p>Put them in a file called <code>.env</code>. <D to="api" hash="make-a-token">Make a token</D> first.</p>
        <pre><code>{`OPENPING_URL=https://app.openping.in/api
OPENPING_TOKEN=op_pat_your_token`}</code></pre>
        <p>Use <D to="api" hash="your-address">your own address</D>. Add <code>.env</code> to <code>.gitignore</code>. You do not need any key from Meta.</p>
      </Section>
      <Section title="Connect">
        <p>Put this in <code>openping_demo.py</code>.</p>
        <pre><code>{`import os
import openping

config = openping.Configuration(
    host=os.environ["OPENPING_URL"],
    access_token=os.environ["OPENPING_TOKEN"],
)
client = openping.ApiClient(config)

contacts = openping.ContactsApi(client)
broadcasts = openping.BroadcastsApi(client)
inbox = openping.InboxApi(client)

print("Signed in as", openping.AuthApi(client).me()["email"])
print("Contacts:", contacts.list_contacts(limit=10)["total"])`}</code></pre>
        <p>Run it:</p>
        <pre><code>{`set -a; . ./.env; set +a
python openping_demo.py`}</code></pre>
        <Callout kind="done">You see how many contacts you have.</Callout>
      </Section>
      <Section title="Send one message">
        <p>For example, when an order ships. You need an <D to="create-a-template">approved template</D>. Here it is <code>order_shipped</code>, with this text: “Hi {"{{1}}"}, your order {"{{2}}"} is on the way.”</p>
        <pre><code>{`def find_template(name):
    for template in broadcasts.list_sendable_templates()["templates"]:
        if template["name"] == name and template["sendable"]:
            return template
    raise LookupError(f"No approved template called {name}")


def send_message(name, country_code, number, template_name, values):
    # If the number is already a contact, you get that contact back.
    contact = contacts.create_contact({
        "name": name,
        "phone": {"country_code": country_code, "number": number},
    })["contact"]
    chat = inbox.start_conversation({"contact_id": contact["id"]})
    sent = inbox.send(chat["id"], {
        "type": "template",
        "template_id": find_template(template_name)["id"],
        "variables": {"body": values},
    })
    return chat["id"], sent["message_id"]


chat_id, message_id = send_message(
    "Priya", "91", "1234000001", "order_shipped", {"1": "Priya", "2": "1042"}
)`}</code></pre>
        <Callout kind="warn">This sends a real WhatsApp message. Try it with your own number. Do not repeat it after a timeout before you check the chat: the person can get it twice.</Callout>
      </Section>
      <Section title="Check if it arrived">
        <p>OpenPing sends in the background, so ask again after some seconds.</p>
        <pre><code>{`def message_state(chat_id, message_id):
    for message in inbox.messages(chat_id)["messages"]:
        if message["id"] == message_id:
            return message["state"]


print(message_state(chat_id, message_id))  # QUEUED, then SENT, DELIVERED, READ`}</code></pre>
        <p>See <D to="api-reference" hash="message-states">all the states</D>.</p>
      </Section>
      <Section title="Send a campaign">
        <p>One template to many contacts. <code>contact.name</code> puts in each person’s own name.</p>
        <pre><code>{`def start_campaign(name, template_name, contact_ids, values, key):
    result = broadcasts.create_broadcast(
        {
            "name": name,
            "template_id": find_template(template_name)["id"],
            "contact_ids": contact_ids,
            "variables": {"body": values},
        },
        _headers={"Idempotency-Key": key},
    )
    return result["broadcast"]["id"]


people = [c["id"] for c in contacts.list_contacts(limit=100)["contacts"]]
campaign_id = start_campaign(
    "Diwali offer", "order_shipped", people,
    {"1": "contact.name", "2": "1042"}, key="diwali-2026",
)

report = broadcasts.broadcast_report(campaign_id)
print(report["total"], report["delivered_total"], report["read_total"])`}</code></pre>
        <Callout kind="tip">The <code>Idempotency-Key</code> stops a double send. If you repeat the call with the same key, you get the first campaign back. Use a new key for each new campaign. Here it goes in with <code>_headers</code>.</Callout>
      </Section>
      <Section title="Read and answer chats">
        <p>Run this every minute or so. OpenPing cannot call your server yet, so your code has to ask.</p>
        <pre><code>{`def answer_new_chats():
    for chat in inbox.conversations(unread=True)["conversations"]:
        thread = inbox.messages(chat["id"])
        new = [m for m in thread["messages"]
               if m["direction"] == "IN" and m["seq"] > chat["read_seq"]]
        for message in new:
            print(chat["phone"], message["content"].get("text"))
        if new and chat["can_reply"]:
            inbox.send(chat["id"], {"type": "text", "text": "Thanks! We will call you soon."})
        inbox.read(chat["id"], {"through_seq": thread["through_seq"]})


answer_new_chats()`}</code></pre>
        <p><code>can_reply</code> is true for 24 hours after the person’s last message. After that, send a template.</p>
      </Section>
      <Section title="Send a picture or file">
        <p>First upload the file, then send it. This works only while <code>can_reply</code> is true.</p>
        <pre><code>{`def send_file(chat_id, kind, path, caption=""):
    asset = inbox.upload(kind, path)
    inbox.send(chat_id, {"type": kind, "asset_id": asset["id"], "text": caption})


send_file(chat_id, "image", "receipt.png", "Your receipt")`}</code></pre>
        <p>The kind is <code>image</code>, <code>video</code>, <code>audio</code>, <code>document</code> or <code>sticker</code>. Audio and stickers have no caption. See <D to="api-fields" hash="files">the types and sizes</D>.</p>
      </Section>
      <Section title="Save files people send you">
        <p>A message with a file has <code>media</code>. When its state is <code>READY</code>, you can get the file.</p>
        <pre><code>{`from pathlib import Path


def save_files(chat_id, folder="."):
    for message in inbox.messages(chat_id)["messages"]:
        media = message["media"]
        if media and media["state"] == "READY":
            Path(folder, media["id"]).write_bytes(inbox.download(media["id"]))


save_files(chat_id)`}</code></pre>
        <Callout kind="warn"><code>media</code> also has a <code>filename</code>. The other person chose it, so do not use it as a path on your server. The code here uses the id.</Callout>
      </Section>
      <Section title="Import a contact file">
        <p>Use a <code>.csv</code> or <code>.xlsx</code> file with a <code>name</code> and a <code>phone</code> column. OpenPing reads it in the background, so wait until it is done.</p>
        <pre><code>{`import time


def import_contacts(path):
    upload = contacts.create_upload(os.path.basename(path), path)["upload"]
    while upload["status"] == "IMPORTING":
        time.sleep(1)
        upload = contacts.get_upload(upload["id"])["upload"]
    if upload["status"] != "DONE":
        raise RuntimeError(f"The import ended as {upload['status']}")
    return upload


people_file = import_contacts("people.csv")
print(people_file["contacts"], "contacts")`}</code></pre>
        <p>Other column names? See <D to="integrate" hash="import-a-big-list">Import a big list</D>.</p>
      </Section>
      <Section title="Plan, pause or stop a campaign">
        <p>This one goes to the people from the file, one day from now. A column such as <code>city</code> works in a template too: write <code>contact.city</code>.</p>
        <pre><code>{`from datetime import datetime, timedelta, timezone

planned = broadcasts.create_broadcast(
    {
        "name": "New year offer",
        "template_id": find_template("order_shipped")["id"],
        "upload_id": people_file["id"],
        "variables": {"body": {"1": "contact.name", "2": "1042"}},
        "scheduled_at": (datetime.now(timezone.utc) + timedelta(days=1)).isoformat(),
    },
    _headers={"Idempotency-Key": "new-year-2027"},
)["broadcast"]

broadcasts.pause_broadcast(planned["id"])
broadcasts.cancel_broadcast(planned["id"])`}</code></pre>
        <p><code>pause_broadcast</code> stops it for now, and <code>retry_broadcast</code> continues it. <code>cancel_broadcast</code> stops it for good.</p>
        <Callout kind="warn">If you pause a planned campaign and then continue it, it starts right away. It does not wait for its time.</Callout>
      </Section>
      <Section title="Save a report as a file">
        <p>The CSV has one line for each person, with the result and the reason if it failed.</p>
        <pre><code>{`Path("report.csv").write_text(broadcasts.export_broadcast(campaign_id))`}</code></pre>
      </Section>
      <Section title="Make a template">
        <p>Meta must approve it before you can send it. That can take some minutes or a day.</p>
        <pre><code>{`templates = openping.TemplatesApi(client)
made = templates.create_template(openping.TemplateCreate.from_dict({
    "name": "order_ready",
    "category": "UTILITY",
    "language": "en_US",
    "body": {"text": "Hi {{1}}, your order {{2}} is ready.", "examples": ["Priya", "1042"]},
    "buttons": [{
        "type": "URL",
        "text": "See order",
        "url": "https://example.com/orders/{{1}}",
        "example": "https://example.com/orders/1042",
    }],
}))["template"]
print(made["status"])  # PENDING until Meta decides`}</code></pre>
        <Callout kind="tip">For a template with buttons, use <code>TemplateCreate.from_dict</code> as here. If you give a plain <code>dict</code>, version 0.1.1 loses the buttons.</Callout>
        <p>Give one example for each blank. Read the state again later with <code>list_templates</code>. If Meta says no, the reason is in <code>rejected_reason</code>. See <D to="api-fields" hash="templates">all the fields</D>.</p>
      </Section>
      <Section title="Stop messages to a person">
        <p>Use this when someone turns off messages in your app. Campaigns then skip them, and <code>send</code> gives the error 409.</p>
        <pre><code>{`def find_contact(number):
    found = contacts.list_contacts(q=number)["contacts"]
    return found[0] if found else None


person = find_contact("1234000001")
contacts.opt_out_contact(person["id"])  # no more messages
contacts.opt_in_contact(person["id"])   # allowed again`}</code></pre>
        <p>If they answer STOP in WhatsApp, OpenPing does this by itself. See <D to="opt-outs">Opt-outs</D>.</p>
      </Section>
      <Section title="Get all your contacts">
        <p>A list gives at most 200 rows at a time. Ask again until you have them all.</p>
        <pre><code>{`def all_contacts():
    start = 0
    while True:
        page = contacts.list_contacts(limit=200, offset=start, order="asc")
        yield from page["contacts"]
        start += 200
        if start >= page["total"]:
            return


print(sum(1 for _ in all_contacts()))`}</code></pre>
      </Section>
      <Section title="Handle errors">
        <pre><code>{`try:
    inbox.send(chat_id, {"type": "text", "text": "Hello"})
except openping.ApiException as error:
    print(error.status, error.body)`}</code></pre>
        <p><code>openping.ApiException</code> has <code>status</code> and <code>body</code>. If a required field is missing, the SDK stops before it calls OpenPing, with a <code>ValueError</code>. See <D to="api-reference" hash="errors">what each number means</D>.</p>
      </Section>
      <Section title="How names look">
        <table>
          <thead><tr><th>What</th><th>In Python</th></tr></thead>
          <tbody>
            <tr><td>Method</td><td><code>create_contact</code></td></tr>
            <tr><td>Field you send</td><td><code>template_id</code></td></tr>
            <tr><td>Answer</td><td>A Python <code>dict</code>: <code>answer["total"]</code></td></tr>
          </tbody>
        </table>
        <p>See <D to="api-reference">every method</D>, <D to="api-fields">every field</D>, or the <a href="https://github.com/openping-in/OpenPing-SDK/tree/main/python" target="_blank" rel="noreferrer">Python source code</a>.</p>
      </Section>
    </Doc>
  )
}
