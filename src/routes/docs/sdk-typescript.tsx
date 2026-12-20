import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/sdk-typescript")({ ssr: true, head: () => docHead("sdk-typescript"), component: Page })

function Page() {
  return (
    <Doc slug="sdk-typescript">
      <InShort>
        <ul>
          <li>Install the SDK from GitHub. It is not on a package site yet.</li>
          <li>Save two values: your OpenPing address and your token.</li>
          <li>The code parts below go in one file, one after the other.</li>
        </ul>
      </InShort>
      <Section title="Install">
        <p>You need: Node.js 22.18 or newer, in a project with <code>"type": "module"</code> in <code>package.json</code>. Plain JavaScript works too: leave out the types.</p>
        <pre><code>{`git clone https://github.com/openping-in/OpenPing-SDK.git
(cd OpenPing-SDK/typescript && npm install)
npm install ./OpenPing-SDK/typescript`}</code></pre>
        <p>The second line builds the SDK. Keep the <code>OpenPing-SDK</code> folder, because your project links to it.</p>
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
        <p>See <D to="api-reference">every method</D>, or the <a href="https://github.com/openping-in/OpenPing-SDK/tree/main/typescript" target="_blank" rel="noreferrer">TypeScript source code</a>.</p>
      </Section>
    </Doc>
  )
}
