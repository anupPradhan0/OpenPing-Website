import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/automation-triggers")({ ssr: true, head: () => docHead("automation-triggers"), component: Page })

function Page() {
  return (
    <Doc slug="automation-triggers">
      <InShort>
        <ul>
          <li>Every flow starts with one thing: a <strong>word</strong> someone writes.</li>
          <li>In the Enterprise Edition, a <strong>reply to a campaign</strong> can start it too.</li>
          <li>If you are not sure, use <strong>Contains</strong> and leave the switches as they are.</li>
        </ul>
      </InShort>
      <Section title="Start with a word">
        <Shot name="trigger-panel" />
        <table>
          <thead><tr><th>Choice</th><th>The flow starts when the message</th></tr></thead>
          <tbody>
            <tr><td><strong>Contains</strong></td><td>Has the word anywhere. Use this one</td></tr>
            <tr><td><strong>Exact</strong></td><td>Is only that word</td></tr>
            <tr><td><strong>Starts</strong></td><td>Begins with that word</td></tr>
            <tr><td><strong>Regex</strong></td><td>Fits a pattern. Only for people who know regular expressions</td></tr>
          </tbody>
        </table>
        <Callout kind="warn">You cannot use STOP or UNSUBSCRIBE. These words always <D to="opt-outs">opt the person out</D>.</Callout>
      </Section>
      <Section title="Start with a campaign reply" ee>
        <p>The flow starts when someone answers your campaign, with any words. See <D to="campaign-replies">Turn campaign replies into leads</D>.</p>
      </Section>
    </Doc>
  )
}
