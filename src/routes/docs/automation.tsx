import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/automation")({ ssr: true, head: () => docHead("automation"), component: Page })

function Page() {
  return (
    <Doc slug="automation">
      <InShort>
        <ul>
          <li>A <strong>flow</strong> answers people for you, day and night.</li>
          <li>Example: someone writes “price”, and they get your prices at once.</li>
          <li>You build it with blocks, like a drawing. You do not need to know how to code.</li>
        </ul>
      </InShort>
      <Section title="The flow we will build">
        <p>A customer writes <strong>hours</strong>. OpenPing answers: “We are open from 8 to 6, every day.”</p>
      </Section>
      <Section title="Make the flow">
        <Steps>
          <Step title="Open Automation">
            <Shot name="open-automation" />
          </Step>
          <Step title="Click New flow">
            <Shot name="flow-new" />
          </Step>
          <Step title="Choose Keyword message">
            <p>It is in the list on the left, under <strong>Starts when</strong>.</p>
            <Shot name="flow-keyword" />
          </Step>
          <Step title="Type your word">
            <p>On the right, type <code>hours</code> and press Enter. You can add more words, such as <code>open</code>.</p>
            <Shot name="flow-word" />
          </Step>
          <Step title="Add the answer">
            <p>Click the dot under the first block, then choose <strong>Text</strong>.</p>
            <Shot name="flow-dot" />
          </Step>
          <Step title="Write your answer">
            <Shot name="flow-text" />
          </Step>
          <Step title="Save it and turn it on">
            <Shot name="flow-live" />
          </Step>
          <Step title="Try it">
            <p>Take another phone and send <code>hours</code> to your WhatsApp number.</p>
          </Step>
        </Steps>
        <Callout kind="done">you get the answer within some seconds. If not, see below.</Callout>
      </Section>
      <Section title="If it does not answer">
        <table>
          <thead><tr><th>Check this</th><th>How</th></tr></thead>
          <tbody>
            <tr><td><strong>Is the flow on?</strong></td><td>The list must say <strong>Live</strong>, not Off</td></tr>
            <tr><td><strong>Does the list say “to fix”?</strong></td><td>Open the flow. A message is empty or a block is not connected</td></tr>
            <tr><td><strong>Did you send the right word?</strong></td><td>Try only the word, with nothing else</td></tr>
            <tr><td><strong>Do messages arrive at all?</strong></td><td>Open the <D to="inbox">Inbox</D>. If your message is not there, check <D to="connect-whatsapp">the connection</D></td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="Look after your flows">
        <Shot name="flow-list" />
        <p><strong>Duplicate</strong> makes a copy. It is only in the Enterprise Edition.</p>
      </Section>
    </Doc>
  )
}
