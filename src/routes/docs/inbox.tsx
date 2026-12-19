import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, EnterpriseBadge, H, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/inbox")({ ssr: true, head: () => docHead("inbox"), component: Page })

function Page() {
  return (
    <Doc slug="inbox">
      <Shot name="inbox-chat" alt="Chats on the left, the open chat in the middle, the person’s details on the right." />

      <H>What is on the page</H>
      <table>
        <thead><tr><th>Part</th><th>What it is for</th></tr></thead>
        <tbody>
          <tr><td><strong>+</strong></td><td>Starts a chat with one of your contacts.</td></tr>
          <tr><td><strong>Search</strong></td><td>Finds a chat by name or number.</td></tr>
          <tr><td><strong>All, Unread</strong></td><td>Shows all chats, or only chats with new messages.</td></tr>
          <tr><td><strong>Live</strong></td><td>The page is connected. New messages appear by themselves.</td></tr>
          <tr><td><strong>Reply window</strong></td><td>Open means you can write freely. Template only means you need a template.</td></tr>
          <tr><td><strong>Pipelines, Fields, View contact</strong> <EnterpriseBadge /></td><td>Change the person’s <D to="pipelines">pipeline stage</D> and <D to="contact-fields">details</D> while you chat.</td></tr>
        </tbody>
      </table>

      <H>Reply to a message</H>
      <ol>
        <li>Click the chat.</li>
        <li>Type in <strong>Type a message</strong> and press Enter. Shift + Enter makes a new line.</li>
        <li>To send a file, click the paper clip.</li>
        <li>To answer one exact message, point at it and click the reply arrow.</li>
      </ol>
      <p>One check mark means sent, two mean delivered, and coloured check marks mean read. If a message fails, click <strong>Send again</strong>.</p>

      <H>The 24-hour rule</H>
      <p>WhatsApp lets you write freely for 24 hours after the person’s last message. Each new message from them starts the 24 hours again. After that, you can only send an approved <D to="templates">template</D>.</p>
      <Shot name="inbox-closed" alt="The last message is older than 24 hours, so OpenPing asks for a template." />
      <ol>
        <li>Open <strong>Choose an approved template</strong> and pick one.</li>
        <li>Fill in its blanks.</li>
        <li>Click send. When the person answers, you can write freely again.</li>
      </ol>

      <H>Start a new chat</H>
      <ol>
        <li>Click <strong>+</strong> at the top of the Inbox.</li>
        <li>Type a name or number and click the person.</li>
        <li>Choose a template and send it.</li>
      </ol>
      <Shot name="inbox-new" alt="Find a contact to start a chat with." />
      <p>If the person is not in the list, <D to="contacts">add them as a contact</D> first.</p>

      <H>If you cannot reply</H>
      <p>Replies and files are settings of your install. If the reply box or the paper clip is missing, ask the person who runs it to turn on <code>INBOX_REPLIES_ENABLED</code> and <code>INBOX_MEDIA_ENABLED</code>.</p>
    </Doc>
  )
}
