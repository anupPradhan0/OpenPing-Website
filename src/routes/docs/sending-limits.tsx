import { createFileRoute } from "@tanstack/react-router"

import { Callout, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/sending-limits")({ ssr: true, head: () => docHead("sending-limits"), component: Page })

function Page() {
  return (
    <Doc slug="sending-limits">
      <InShort>
        <ul>
          <li>Meta decides how many people you can message in 24 hours. A new number starts at <strong>250</strong>.</li>
          <li>The limit grows when people like your messages and your business is verified at Meta.</li>
          <li>Not every message arrives. The report always says why.</li>
        </ul>
      </InShort>
      <Section title="See your limit">
        <Steps>
          <Step title="Open Overview">
            <p>It is the first page after you sign in.</p>
          </Step>
          <Step title="Scroll to the dark card">
            <Shot name="limit-card" />
          </Step>
        </Steps>
        <Callout kind="tip">The 24 hours are rolling. Room comes back one day after each message, not at midnight.</Callout>
      </Section>
      <Section title="When your list is too big for today">
        <p>OpenPing asks what you want before it sends:</p>
        <ul>
          <li><strong>Wait until everyone fits.</strong> It checks every hour and sends the rest by itself.</li>
          <li><strong>Send to the first people only.</strong> The others do not get the message.</li>
        </ul>
        <Callout kind="warn">If your list is bigger than the limit for a full day, waiting does not help. Split your list into smaller files.</Callout>
      </Section>
      <Section title="Why a message fails">
        <table>
          <thead><tr><th>The report says</th><th>What to do</th></tr></thead>
          <tbody>
            <tr><td><strong>Meta capped marketing messages to this person</strong></td><td>They got many offers lately, from all companies. Try again after 24 hours.</td></tr>
            <tr><td><strong>Not deliverable, the number may not be on WhatsApp</strong></td><td>Check the number and the country code.</td></tr>
            <tr><td><strong>Stopped marketing messages</strong></td><td>Do not try again. They chose this in WhatsApp.</td></tr>
            <tr><td><strong>Opted out</strong></td><td>They replied STOP, or your team opted them out.</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="Keep your limit growing">
        <ul>
          <li>Message only people who said yes.</li>
          <li>Write “Reply STOP to opt out” at the end of your offers.</li>
          <li>Send less often, but send something useful.</li>
          <li>Verify your business in Meta Business settings.</li>
        </ul>
      </Section>
    </Doc>
  )
}
