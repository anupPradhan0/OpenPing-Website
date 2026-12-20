import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/sdk-typescript")({ ssr: true, head: () => docHead("sdk-typescript"), component: Page })

function Page() {
  return (
    <Doc slug="sdk-typescript">
      <InShort>
        <ul>
          <li>Install the SDK with <code>npm install @openping/sdk</code>.</li>
          <li>Save two values: your OpenPing address and your token.</li>
          <li>The code parts below go in one file, one after the other.</li>
        </ul>
      </InShort>
      <Section title="Install">
        <p>You need: Node.js 20 or newer. To run the <code>.ts</code> file below without a build step, use 22.18 or newer, in a project with <code>"type": "module"</code> in <code>package.json</code>. Plain JavaScript works too: leave out the types.</p>
        <pre><code>{`npm install @openping/sdk`}</code></pre>
        <p>Use it only in code that runs on your server, such as an Express or Next.js route. In the browser, everyone could read your token.</p>
        <p>The package is on <a href="https://www.npmjs.com/package/@openping/sdk" target="_blank" rel="noreferrer">npm</a>. To get a newer version later:</p>
        <pre><code>{`npm install @openping/sdk@latest`}</code></pre>
        <Callout kind="tip">While the version starts with 0, a change in the second number can change how a method works. Read the <a href="https://github.com/openping-in/OpenPing-SDK/releases" target="_blank" rel="noreferrer">list of changes</a> before you update.</Callout>
      </Section>
      <Section title="Save your address and token">
        <p>Put them in a file called <code>.env</code>. <D to="api" hash="make-a-token">Make a token</D> first.</p>
        <pre><code>{`OPENPING_URL=https://app.openping.in/api
OPENPING_TOKEN=op_pat_your_token`}</code></pre>
        <p>Use <D to="api" hash="your-address">your own address</D>. Add <code>.env</code> to <code>.gitignore</code>. You do not need any key from Meta.</p>
      </Section>
      <Section title="Connect">
        <p>Put this in <code>openping.ts</code>.</p>
        <pre><code>{`import { AuthApi, BroadcastsApi, Configuration, ContactsApi, InboxApi, ResponseError } from "@openping/sdk"

const config = new Configuration({
  basePath: process.env.OPENPING_URL,
  accessToken: process.env.OPENPING_TOKEN,
})

const contacts = new ContactsApi(config)
const broadcasts = new BroadcastsApi(config)
const inbox = new InboxApi(config)

const me = await new AuthApi(config).me()
const list = await contacts.listContacts({ limit: 10 })
console.log("Signed in as", me.email)
console.log("Contacts:", list.total)`}</code></pre>
        <p>Run it:</p>
        <pre><code>{`node --env-file=.env openping.ts`}</code></pre>
        <Callout kind="done">You see how many contacts you have.</Callout>
      </Section>
      <Section title="Send one message">
        <p>For example, when an order ships. You need an <D to="create-a-template">approved template</D>. Here it is <code>order_shipped</code>, with this text: “Hi {"{{1}}"}, your order {"{{2}}"} is on the way.”</p>
        <pre><code>{`async function findTemplate(name: string) {
  const { templates } = await broadcasts.listSendableTemplates()
  const found = templates.find((t: any) => t.name === name && t.sendable)
  if (!found) throw new Error(\`No approved template called \${name}\`)
  return found
}

async function sendMessage(name: string, countryCode: string, number: string, template: string, values: object) {
  // If the number is already a contact, you get that contact back.
  const { contact } = await contacts.createContact({
    contactCreate: { name, phone: { countryCode, number } },
  })
  const chat = await inbox.startConversation({ startBody: { contactId: contact.id } })
  const { id: templateId } = await findTemplate(template)
  const sent = await inbox.send({
    cid: chat.id,
    sendBody: { type: "template", templateId, variables: { body: values } },
  })
  return { chatId: chat.id, messageId: sent.message_id }
}

const { chatId, messageId } = await sendMessage("Priya", "91", "1234000001", "order_shipped", { 1: "Priya", 2: "1042" })`}</code></pre>
        <Callout kind="warn">This sends a real WhatsApp message. Try it with your own number. Do not repeat it after a timeout before you check the chat: the person can get it twice.</Callout>
      </Section>
      <Section title="Check if it arrived">
        <p>OpenPing sends in the background, so ask again after some seconds.</p>
        <pre><code>{`async function messageState(chatId: string, messageId: string) {
  const { messages } = await inbox.messages({ cid: chatId })
  return messages.find((m: any) => m.id === messageId)?.state
}

console.log(await messageState(chatId, messageId)) // QUEUED, then SENT, DELIVERED, READ`}</code></pre>
        <p>See <D to="api-reference" hash="message-states">all the states</D>.</p>
      </Section>
      <Section title="Send a campaign">
        <p>One template to many contacts. <code>contact.name</code> puts in each person’s own name.</p>
        <pre><code>{`async function startCampaign(name: string, template: string, contactIds: string[], values: object, key: string) {
  const { id: templateId } = await findTemplate(template)
  const { broadcast } = await broadcasts.createBroadcast(
    { broadcastCreate: { name, templateId, contactIds, variables: { body: values } } },
    async ({ init }) => ({ headers: { ...init.headers, "Idempotency-Key": key } }),
  )
  return broadcast.id
}

const everyone = await contacts.listContacts({ limit: 100 })
const people = everyone.contacts.map((c: any) => c.id)
const campaignId = await startCampaign("Diwali offer", "order_shipped", people, { 1: "contact.name", 2: "1042" }, "diwali-2026")

const report = await broadcasts.broadcastReport({ broadcastId: campaignId })
console.log(report.total, report.delivered_total, report.read_total)`}</code></pre>
        <Callout kind="tip">The <code>Idempotency-Key</code> stops a double send. If you repeat the call with the same key, you get the first campaign back. Use a new key for each new campaign. Here it goes in with the second argument.</Callout>
      </Section>
      <Section title="Read and answer chats">
        <p>Run this every minute or so. OpenPing cannot call your server yet, so your code has to ask.</p>
        <pre><code>{`async function answerNewChats() {
  const { conversations } = await inbox.conversations({ unread: true })
  for (const chat of conversations) {
    const thread = await inbox.messages({ cid: chat.id })
    const fresh = thread.messages.filter((m: any) => m.direction === "IN" && m.seq > chat.read_seq)
    for (const message of fresh) console.log(chat.phone, message.content.text)
    if (fresh.length && chat.can_reply) {
      await inbox.send({ cid: chat.id, sendBody: { type: "text", text: "Thanks! We will call you soon." } })
    }
    await inbox.read({ cid: chat.id, readBody: { throughSeq: thread.through_seq } })
  }
}

await answerNewChats()`}</code></pre>
        <p><code>can_reply</code> is true for 24 hours after the person’s last message. After that, send a template.</p>
      </Section>
      <Section title="Send a picture or file">
        <p>First upload the file, then send it. This works only while <code>can_reply</code> is true.</p>
        <pre><code>{`import { readFile, writeFile } from "node:fs/promises"
import { basename } from "node:path"

async function sendFile(chatId: string, kind: "image" | "video" | "audio" | "document", path: string, mime: string, caption = "") {
  const file = new File([await readFile(path)], basename(path), { type: mime })
  const asset = await inbox.upload({ kind, file })
  await inbox.send({ cid: chatId, sendBody: { type: kind, assetId: asset.id, text: caption } })
}

await sendFile(chatId, "image", "receipt.png", "image/png", "Your receipt")`}</code></pre>
        <p>The kind is <code>image</code>, <code>video</code>, <code>audio</code>, <code>document</code> or <code>sticker</code>. Audio and stickers have no caption. Give the right type, such as <code>image/png</code>. OpenPing checks it. See <D to="api-fields" hash="files">the types and sizes</D>.</p>
      </Section>
      <Section title="Save files people send you">
        <p>A message with a file has <code>media</code>. When its state is <code>READY</code>, you can get the file.</p>
        <pre><code>{`async function saveFiles(chatId: string) {
  const { messages } = await inbox.messages({ cid: chatId })
  for (const { media } of messages) {
    if (media?.state !== "READY") continue
    const file = await inbox.download({ assetId: media.id })
    await writeFile(media.id, Buffer.from(await file.arrayBuffer()))
  }
}

await saveFiles(chatId)`}</code></pre>
        <Callout kind="warn"><code>media</code> also has a <code>filename</code>. The other person chose it, so do not use it as a path on your server. The code here uses the id.</Callout>
      </Section>
      <Section title="Import a contact file">
        <p>Use a <code>.csv</code> or <code>.xlsx</code> file with a <code>name</code> and a <code>phone</code> column. OpenPing reads it in the background, so wait until it is done.</p>
        <pre><code>{`import { openAsBlob } from "node:fs"

async function importContacts(path: string) {
  let { upload } = await contacts.createUpload({ fileName: basename(path), body: await openAsBlob(path) })
  while (upload.status === "IMPORTING") {
    await new Promise((done) => setTimeout(done, 1000))
    upload = (await contacts.getUpload({ uploadId: upload.id })).upload
  }
  if (upload.status !== "DONE") throw new Error(\`The import ended as \${upload.status}\`)
  return upload
}

const peopleFile = await importContacts("people.csv")
console.log(peopleFile.contacts, "contacts")`}</code></pre>
        <p>Other column names? See <D to="integrate" hash="import-a-big-list">Import a big list</D>.</p>
      </Section>
      <Section title="Plan, pause or stop a campaign">
        <p>This one goes to the people from the file, one day from now. A column such as <code>city</code> works in a template too: write <code>contact.city</code>.</p>
        <pre><code>{`const { id: templateId } = await findTemplate("order_shipped")
const { broadcast: planned } = await broadcasts.createBroadcast(
  {
    broadcastCreate: {
      name: "New year offer",
      templateId,
      uploadId: peopleFile.id,
      variables: { body: { 1: "contact.name", 2: "1042" } },
      scheduledAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    },
  },
  async ({ init }) => ({ headers: { ...init.headers, "Idempotency-Key": "new-year-2027" } }),
)

await broadcasts.pauseBroadcast({ broadcastId: planned.id })
await broadcasts.cancelBroadcast({ broadcastId: planned.id })`}</code></pre>
        <p><code>pauseBroadcast</code> stops it for now, and <code>retryBroadcast</code> continues it. <code>cancelBroadcast</code> stops it for good.</p>
        <Callout kind="warn">If you pause a planned campaign and then continue it, it starts right away. It does not wait for its time.</Callout>
      </Section>
      <Section title="Save a report as a file">
        <p>The CSV has one line for each person, with the result and the reason if it failed.</p>
        <pre><code>{`await writeFile("report.csv", await broadcasts.exportBroadcast({ broadcastId: campaignId }))`}</code></pre>
      </Section>
      <Section title="Make a template">
        <p>Meta must approve it before you can send it. That can take some minutes or a day.</p>
        <pre><code>{`import { TemplatesApi } from "@openping/sdk"

const templates = new TemplatesApi(config)
const { template: made } = await templates.createTemplate({
  templateCreate: {
    name: "order_ready",
    category: "UTILITY",
    language: "en_US",
    body: { text: "Hi {{1}}, your order {{2}} is ready.", examples: ["Priya", "1042"] },
    buttons: [{
      type: "URL",
      text: "See order",
      url: "https://example.com/orders/{{1}}",
      example: "https://example.com/orders/1042",
    }],
  },
})
console.log(made.status) // PENDING until Meta decides`}</code></pre>
        <p>Give one example for each blank. Read the state again later with <code>listTemplates</code>. If Meta says no, the reason is in <code>rejected_reason</code>. See <D to="api-fields" hash="templates">all the fields</D>.</p>
      </Section>
      <Section title="Stop messages to a person">
        <p>Use this when someone turns off messages in your app. Campaigns then skip them, and <code>send</code> gives the error 409.</p>
        <pre><code>{`async function findContact(number: string) {
  const found = await contacts.listContacts({ q: number })
  return found.contacts[0]
}

const person = await findContact("1234000001")
await contacts.optOutContact({ contactId: person.id }) // no more messages
await contacts.optInContact({ contactId: person.id }) // allowed again`}</code></pre>
        <p>If they answer STOP in WhatsApp, OpenPing does this by itself. See <D to="opt-outs">Opt-outs</D>.</p>
      </Section>
      <Section title="Get all your contacts">
        <p>A list gives at most 200 rows at a time. Ask again until you have them all.</p>
        <pre><code>{`async function* allContacts() {
  for (let offset = 0; ; offset += 200) {
    const page = await contacts.listContacts({ limit: 200, offset, order: "asc" })
    yield* page.contacts
    if (offset + 200 >= page.total) return
  }
}

let count = 0
for await (const contact of allContacts()) count++
console.log(count)`}</code></pre>
      </Section>
      <Section title="Handle errors">
        <pre><code>{`try {
  await inbox.send({ cid: chatId, sendBody: { type: "text", text: "Hello" } })
} catch (error) {
  if (!(error instanceof ResponseError)) throw error
  console.log(error.response.status, await error.response.json())
}`}</code></pre>
        <p><code>ResponseError</code> has the <code>response</code>. If OpenPing cannot be reached, you get a <code>FetchError</code>. See <D to="api-reference" hash="errors">what each number means</D>.</p>
      </Section>
      <Section title="How names look">
        <table>
          <thead><tr><th>What</th><th>In TypeScript</th></tr></thead>
          <tbody>
            <tr><td>Method</td><td><code>createContact</code></td></tr>
            <tr><td>Field you send</td><td><code>templateId</code></td></tr>
            <tr><td>Answer</td><td>A plain object, with the API’s own names: <code>report.read_total</code></td></tr>
          </tbody>
        </table>
        <p>See <D to="api-reference">every method</D>, <D to="api-fields">every field</D>, or the <a href="https://github.com/openping-in/OpenPing-SDK/tree/main/typescript" target="_blank" rel="noreferrer">TypeScript source code</a>.</p>
      </Section>
    </Doc>
  )
}
