import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/campaign-replies")({ ssr: true, head: () => docHead("campaign-replies"), component: Page })

function Page() {
  return (
    <Doc slug="campaign-replies">
      <InShort>
        <ul>
          <li>People who answer your campaign are your warmest leads.</li>
          <li>This flow thanks them and puts them on your <D to="pipelines">sales board</D>, by itself.</li>
          <li>You build it once, with three blocks.</li>
        </ul>
      </InShort>
      <Section title="Build it">
        <Steps>
          <Step title="Make a new flow">
            <p>Open <strong>Automation</strong> and click <strong>New flow</strong>.</p>
          </Step>
          <Step title="Choose Reply to a campaign">
            <Shot name="cr-choose" />
          </Step>
          <Step title="Tick your campaigns">
            <Shot name="cr-campaigns" />
          </Step>
          <Step title="Add the person to your board">
            <p>Click the dot under the first block and choose <strong>Add to CRM</strong>.</p>
            <Shot name="cr-crm" />
          </Step>
          <Step title="Say thank you">
            <p>Click the dot under that block, choose <strong>Text</strong>, and write a short message.</p>
          </Step>
          <Step title="Save it and turn on Live" />
        </Steps>
        <Callout kind="done">someone answers your campaign and their card appears on the board.</Callout>
      </Section>
      <Section title="Good to know">
        <ul>
          <li>It runs once for each person. Later messages go to the <D to="inbox">Inbox</D> as usual.</li>
          <li>Someone who is already on the board stays in their column.</li>
          <li>People who answer STOP are opted out. The flow does not run for them.</li>
        </ul>
      </Section>
    </Doc>
  )
}
