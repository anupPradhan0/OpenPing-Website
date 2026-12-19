import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/resellers")({ ssr: true, head: () => docHead("resellers"), component: Page })

function Page() {
  return (
    <Doc slug="resellers">
      <InShort>
        <ul>
          <li>For agencies that set up OpenPing for other businesses.</li>
          <li>Each client gets their own workspace and their own sign-in.</li>
          <li>You see their totals. You <strong>never</strong> see their chats, contacts or campaigns.</li>
        </ul>
      </InShort>
      <Section title="Add a client">
        <Steps>
          <Step title="Open Clients">
            <Shot name="open-clients" />
          </Step>
          <Step title="Click New client">
            <Shot name="cl-click" />
          </Step>
          <Step title="Fill in the form">
            <Shot name="cl-form" />
          </Step>
          <Step title="Send them the password in private">
            <p>They sign in and <D to="connect-whatsapp">connect their WhatsApp number</D>.</p>
          </Step>
        </Steps>
      </Section>
      <Section title="Follow your clients">
        <Shot name="cl-list" />
        <p>Inside a client you can add admins, see the numbers, change the name, or click <strong>Disable client</strong>. A disabled client cannot use OpenPing until you enable it again.</p>
      </Section>
      <Section title="Set your prices">
        <p>Nothing is charged here. The page helps you write your invoices.</p>
        <Steps>
          <Step title="Open Billing">
            <Shot name="rb-top" />
          </Step>
          <Step title="Scroll to Price for your clients">
            <Shot name="rb-price" />
          </Step>
        </Steps>
        <Callout kind="tip">OpenPing warns you when a price is lower than your cost. A new price counts only for messages that arrive after you save.</Callout>
      </Section>
    </Doc>
  )
}
