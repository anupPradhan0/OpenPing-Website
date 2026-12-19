import { createFileRoute } from "@tanstack/react-router"

import { Callout, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/automation-replies")({ ssr: true, head: () => docHead("automation-replies"), component: Page })

function Page() {
  return (
    <Doc slug="automation-replies">
      <InShort>
        <ul>
          <li>Give each button its own path, so people get the right answer.</li>
          <li>Use <strong>No answer</strong> to write to people who go quiet.</li>
          <li>Put the person’s name in the message. It feels more friendly.</li>
        </ul>
      </InShort>
      <Section title="Give each answer its own path">
        <Steps>
          <Step title="Add Reply buttons">
            <p>Choose it in the list on the left, under <strong>Ask a question</strong>. Write your question and the names of the buttons.</p>
            <Shot name="paths-buttons" />
          </Step>
          <Step title="Look at the dots under the block">
            <p>Each dot is one path. Click a dot to add what comes next, or drag it to another block.</p>
            <Shot name="paths-dots" />
          </Step>
          <Step title="Choose how long to wait">
            <p>Click the block, scroll to <strong>When they reply</strong>, and choose 30 minutes, 1, 4 or 23 hours.</p>
          </Step>
        </Steps>
        <Callout kind="tip">You can leave a path empty. The flow just ends there.</Callout>
      </Section>
      <Section title="Wait before the next message">
        <Steps>
          <Step title="Click a block" />
          <Step title="Find Next step on the right">
            <Shot name="wait-next" />
          </Step>
        </Steps>
        <Callout kind="warn">After a long pause, the 24 hours may be over. Open <strong>More settings</strong> and choose a template to send instead.</Callout>
      </Section>
      <Section title="Use the person’s name">
        <Steps>
          <Step title="Click Insert variable">
            <Shot name="name-click" />
          </Step>
          <Step title="Choose First name">
            <p>Also type a word for people without a name, such as “there”. Priya gets “Hi Priya”. The others get “Hi there”.</p>
          </Step>
        </Steps>
      </Section>
      <Section title="Use an answer later">
        <Steps>
          <Step title="Find Save the answer">
            <p>It is in the settings of every block that asks something. Type a short name, such as <code>team_size</code>.</p>
          </Step>
          <Step title="Use it in a later message">
            <p>Click <strong>Insert variable</strong> and choose that name.</p>
          </Step>
        </Steps>
      </Section>
    </Doc>
  )
}
