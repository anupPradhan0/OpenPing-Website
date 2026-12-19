import { createFileRoute } from "@tanstack/react-router"

import { Callout, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/opt-outs")({ ssr: true, head: () => docHead("opt-outs"), component: Page })

function Page() {
  return (
    <Doc slug="opt-outs">
      <InShort>
        <ul>
          <li>A person replies <strong>STOP</strong> and your campaigns skip them. You do nothing.</li>
          <li>You can also opt someone out yourself with one click.</li>
          <li>Only opt a person back in if they asked for it.</li>
        </ul>
      </InShort>
      <Section title="How people stop your messages">
        <p>They send one of these, and nothing else: <strong>STOP</strong>, <strong>STOP PROMOTIONS</strong>, <strong>UNSUBSCRIBE</strong> or <strong>OPT OUT</strong>.</p>
        <p>To come back, they send <strong>START</strong> or <strong>SUBSCRIBE</strong>.</p>
      </Section>
      <Section title="Opt someone out yourself">
        <Steps>
          <Step title="Find the person">
            <p>Open your contacts and search for the name or number.</p>
          </Step>
          <Step title="Click Opt out">
            <Shot name="optout-click" />
          </Step>
          <Step title="Check the label">
            <p>It now says <strong>Opted out</strong>. To undo it, click <strong>Opt back in</strong>.</p>
          </Step>
        </Steps>
        <Callout kind="warn">If you opt someone out by hand, they cannot come back by sending START. Only your team can opt them back in.</Callout>
      </Section>
      <Section title="What the labels mean">
        <table>
          <thead><tr><th>Label</th><th>Meaning</th></tr></thead>
          <tbody>
            <tr><td><strong>Subscribed</strong></td><td>Gets your campaigns</td></tr>
            <tr><td><strong>No marketing</strong></td><td>Turned off offers inside WhatsApp. Still gets updates, such as orders</td></tr>
            <tr><td><strong>Opted out</strong></td><td>Gets no campaigns</td></tr>
          </tbody>
        </table>
        <Callout kind="tip">End your offers with “Reply STOP to opt out”. Losing one contact is better than being blocked.</Callout>
      </Section>
    </Doc>
  )
}
