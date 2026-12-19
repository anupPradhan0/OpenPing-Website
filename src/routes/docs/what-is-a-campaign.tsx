import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/what-is-a-campaign")({ ssr: true, head: () => docHead("what-is-a-campaign"), component: Page })

function Page() {
  return (
    <Doc slug="what-is-a-campaign">
      <InShort>
        <ul>
          <li>A campaign sends <strong>one WhatsApp message to many people</strong>.</li>
          <li>Each person gets it in a private chat. They cannot see who else got it.</li>
          <li>You need two things: a list of people, and a message that Meta has approved.</li>
        </ul>
      </InShort>
      <Section title="What it looks like">
        <Shot name="camp-page" />
      </Section>
      <Section title="When to use one">
        <ul>
          <li>You have a sale or a new product.</li>
          <li>You want to remind people about a payment, a renewal or a visit.</li>
          <li>You have news about orders, opening hours or an event.</li>
        </ul>
        <p>To write to one person, use the <D to="inbox">Inbox</D>.</p>
      </Section>
      <Section title="Three rules to remember">
        <ul>
          <li><strong>Ask first.</strong> Send marketing only to people who said yes. If many people block you, Meta can limit your number.</li>
          <li><strong>STOP means stop.</strong> People who reply STOP are skipped by themselves. See <D to="opt-outs">Opt-outs</D>.</li>
          <li><strong>There is a daily limit.</strong> Meta decides how many people you can message in 24 hours. See <D to="sending-limits">Sending limits</D>.</li>
        </ul>
        <Callout kind="tip">Some apps call a campaign a “broadcast”. It is the same thing.</Callout>
      </Section>
    </Doc>
  )
}
