import { createFileRoute } from "@tanstack/react-router"

import { Callout, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/whatsapp-accounts")({ ssr: true, head: () => docHead("whatsapp-accounts"), component: Page })

function Page() {
  return (
    <Doc slug="whatsapp-accounts">
      <InShort>
        <ul>
          <li>Use more than one WhatsApp number, for example Sales and Support.</li>
          <li>See if each number works.</li>
          <li>Choose the number you work with at the top of the screen.</li>
        </ul>
      </InShort>
      <Section title="Add a number">
        <Steps>
          <Step title="Open WhatsApp accounts">
            <Shot name="open-numbers" />
          </Step>
          <Step title="Click Add a number">
            <Shot name="num-click" />
          </Step>
          <Step title="Choose where it belongs">
            <Shot name="num-where" />
          </Step>
          <Step title="Click Find my numbers, choose one, and click Connect" />
        </Steps>
        <Callout kind="done">the number is in your list and says <strong>Working</strong>.</Callout>
      </Section>
      <Section title="Check a number">
        <p>Click a number in the list to open it.</p>
        <Shot name="num-detail" />
      </Section>
      <Section title="Switch between numbers">
        <Steps>
          <Step title="Open the list at the top">
            <Shot name="num-switch" />
          </Step>
          <Step title="Choose a number">
            <p>The Inbox, campaigns and templates now belong to that number.</p>
          </Step>
        </Steps>
      </Section>
    </Doc>
  )
}
