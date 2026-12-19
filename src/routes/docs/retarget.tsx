import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/retarget")({ ssr: true, head: () => docHead("retarget"), component: Page })

function Page() {
  return (
    <Doc slug="retarget">
      <InShort>
        <ul>
          <li>Retarget sends a campaign again, <strong>only to the people it did not reach</strong>.</li>
          <li>OpenPing already ticks the people who are worth another try.</li>
          <li>Wait 24 hours first. Many failures go away in that time.</li>
        </ul>
      </InShort>
      <Section title="Do it">
        <Steps>
          <Step title="Open the report of a finished campaign">
            <p>Click the eye next to it on the Campaigns page.</p>
          </Step>
          <Step title="Click Retarget">
            <Shot name="retarget-button" />
          </Step>
          <Step title="Check who gets it">
            <Shot name="retarget-groups" />
          </Step>
          <Step title="Check the message and send">
            <p>This is the same as <D to="send-a-campaign">sending a campaign</D>.</p>
          </Step>
        </Steps>
      </Section>
      <Section title="If you do not see the button">
        <ul>
          <li>The campaign is still sending. Wait until it ends.</li>
          <li>Nobody failed, so there is nothing to do.</li>
          <li>It is not turned on for you. Ask the person who runs your OpenPing.</li>
        </ul>
      </Section>
    </Doc>
  )
}
