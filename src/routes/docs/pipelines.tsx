import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/pipelines")({ ssr: true, head: () => docHead("pipelines"), component: Page })

function Page() {
  return (
    <Doc slug="pipelines">
      <InShort>
        <ul>
          <li>A pipeline is a board that shows <strong>how far you are with each customer</strong>.</li>
          <li>Each card is one person. Each column is a step, such as New, Contacted or Won.</li>
          <li>Drag a card to the right when you get closer to a sale.</li>
        </ul>
      </InShort>
      <Section title="What is on the board">
        <Shot name="board" />
      </Section>
      <Section title="Put a person on the board">
        <Steps>
          <Step title="Open CRM, then Pipelines">
            <Shot name="pipe-open" />
          </Step>
          <Step title="Click Add contact">
            <Shot name="pipe-add" />
          </Step>
          <Step title="Choose the column and the person">
            <Shot name="pipe-pick" />
          </Step>
        </Steps>
      </Section>
      <Section title="Change a card">
        <Steps>
          <Step title="Click the card">
            <Shot name="card-click" />
          </Step>
          <Step title="Change what you need">
            <Shot name="card-edit" />
          </Step>
        </Steps>
      </Section>
      <Section title="Make your own pipeline">
        <Steps>
          <Step title="Click New pipeline">
            <Shot name="newpipe-click" />
          </Step>
          <Step title="Start from an example">
            <Shot name="newpipe-form" />
          </Step>
          <Step title="Click Create" />
        </Steps>
        <Callout kind="warn">You cannot remove a column that still has cards. Move the cards first.</Callout>
      </Section>
      <Section title="Save time">
        <ul>
          <li>In the <D to="inbox">Inbox</D>, change the column and owner next to the chat.</li>
          <li>Let OpenPing add people for you. See <D to="campaign-replies">Turn campaign replies into leads</D>.</li>
        </ul>
      </Section>
    </Doc>
  )
}
