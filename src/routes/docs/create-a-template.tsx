import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/create-a-template")({ ssr: true, head: () => docHead("create-a-template"), component: Page })

function Page() {
  return (
    <Doc slug="create-a-template">
      <InShort>
        <ul>
          <li>Choose a type, give it a name, write the message, send it to Meta.</li>
          <li>For almost everything, the type is <strong>Standard</strong>.</li>
          <li>You can use it when the status says <strong>Approved</strong>.</li>
        </ul>
      </InShort>
      <Section title="Start">
        <Steps>
          <Step title="Open Templates">
            <Shot name="open-templates" />
          </Step>
          <Step title="Click New template">
            <Shot name="tpl-new" />
          </Step>
          <Step title="Choose Standard">
            <Shot name="tpl-type" />
          </Step>
        </Steps>
      </Section>
      <Section title="Give it a name">
        <Steps>
          <Step title="Type a name">
            <p>Use small letters, numbers and underscores, such as <code>new_year_offer</code>. Only your team sees it. You cannot change it later.</p>
            <Shot name="tpl-name" />
          </Step>
        </Steps>
        <Callout kind="tip">The message is in English unless you change it under <strong>More options</strong>.</Callout>
      </Section>
      <Section title="Write the message">
        <Steps>
          <Step title="Type your message">
            <Shot name="tpl-write" />
          </Step>
          <Step title="Add extras if you want">
            <Shot name="tpl-extras" />
          </Step>
        </Steps>
      </Section>
      <Section title="Send it to Meta">
        <Steps>
          <Step title="Read the list on the right">
            <p>It tells you what is missing. In this picture, the example is missing.</p>
            <Shot name="tpl-send" />
          </Step>
          <Step title="Wait for Approved">
            <p>Open <strong>Templates</strong> again after some minutes and click <strong>Sync with Meta</strong>.</p>
          </Step>
        </Steps>
        <Callout kind="done">the status says <strong>Approved</strong>. Now <D to="send-a-campaign">send a campaign</D>.</Callout>
      </Section>
      <Section title="Get approved the first time">
        <ul>
          <li>Do not start or end the message with a blank. Put words around it.</li>
          <li>Say who you are and why you write.</li>
          <li>Never ask for a password or a card number.</li>
          <li>Do not write things like “Claim your prize now”. Meta thinks it is a scam.</li>
        </ul>
      </Section>
    </Doc>
  )
}
