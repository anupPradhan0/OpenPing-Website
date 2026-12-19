import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/contacts")({ ssr: true, head: () => docHead("contacts"), component: Page })

function Page() {
  return (
    <Doc slug="contacts">
      <InShort>
        <ul>
          <li>Contacts is the list of everyone you can message.</li>
          <li>Open it with the people icon in the menu. It is called <strong>Contacts</strong> in the open-source edition and <strong>CRM</strong> in the Enterprise Edition.</li>
          <li>Add one person by hand, or <D to="import-contacts">many from an Excel file</D>.</li>
        </ul>
      </InShort>
      <Section title="What is on the page">
        <Shot name="contacts-page" />
      </Section>
      <Section title="Add one person">
        <Steps>
          <Step title="Open your contacts">
            <Shot name="open-contacts" />
          </Step>
          <Step title="Click Add contact">
            <Shot name="add-click" />
          </Step>
          <Step title="Fill in the form">
            <Shot name="add-form" />
          </Step>
        </Steps>
        <Callout kind="done">the person is at the top of the list, with the label <strong>Subscribed</strong>.</Callout>
      </Section>
      <Section title="Send a campaign to some people">
        <Steps>
          <Step title="Tick the people">
            <p>The box at the top of the list ticks everyone on the page.</p>
            <Shot name="tick-people" />
          </Step>
          <Step title="Click Send campaign">
            <Shot name="tick-send" />
          </Step>
          <Step title="Choose the message">
            <p>Go on with <D to="send-a-campaign">Send a campaign</D>.</p>
          </Step>
        </Steps>
      </Section>
    </Doc>
  )
}
