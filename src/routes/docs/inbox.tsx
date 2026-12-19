import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/inbox")({ ssr: true, head: () => docHead("inbox"), component: Page })

function Page() {
  return (
    <Doc slug="inbox">
      <InShort>
        <ul>
          <li>All WhatsApp chats with your customers are here.</li>
          <li>You can write freely for <strong>24 hours after the customer’s last message</strong>.</li>
          <li>After that, you can only send a <D to="templates">template</D>.</li>
        </ul>
      </InShort>
      <Section title="What is on the page">
        <Shot name="inbox-page" />
        <p>In the Enterprise Edition, the panel on the right also shows the person’s <D to="pipelines">pipeline</D> and <D to="contact-fields">fields</D>.</p>
      </Section>
      <Section title="Answer a customer">
        <Steps>
          <Step title="Open the Inbox">
            <Shot name="open-inbox" />
          </Step>
          <Step title="Click the chat">
            <Shot name="chat-click" />
          </Step>
          <Step title="Type and send">
            <Shot name="chat-send" />
          </Step>
        </Steps>
        <table>
          <thead><tr><th>Mark under the message</th><th>Meaning</th></tr></thead>
          <tbody>
            <tr><td><strong>One tick</strong></td><td>Sent</td></tr>
            <tr><td><strong>Two ticks</strong></td><td>Delivered</td></tr>
            <tr><td><strong>Coloured ticks</strong></td><td>Read</td></tr>
          </tbody>
        </table>
        <Callout kind="tip">To answer one exact message, point at it and click the small arrow.</Callout>
      </Section>
      <Section title="When the 24 hours are over">
        <Steps>
          <Step title="Open the list of templates">
            <Shot name="closed-pick" />
          </Step>
          <Step title="Choose one, fill in the blanks, and send">
            <p>When the customer answers, you can write freely again.</p>
          </Step>
        </Steps>
      </Section>
      <Section title="Start a new chat">
        <Steps>
          <Step title="Click the plus">
            <Shot name="newchat-plus" />
          </Step>
          <Step title="Find the person">
            <Shot name="newchat-find" />
          </Step>
          <Step title="Choose a template and send it">
            <p>The first message to a person must be a template.</p>
          </Step>
        </Steps>
        <Callout kind="tip">Is the person not there? <D to="contacts">Add them to your contacts</D> first.</Callout>
      </Section>
      <Section title="If you cannot answer">
        <p>If the message box is missing, replies are turned off on your OpenPing. Ask the person who runs it to set <code>INBOX_REPLIES_ENABLED</code> to true. For photos and files, the setting is <code>INBOX_MEDIA_ENABLED</code>.</p>
      </Section>
    </Doc>
  )
}
