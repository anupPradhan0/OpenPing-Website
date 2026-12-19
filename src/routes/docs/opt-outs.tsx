import { createFileRoute } from "@tanstack/react-router"

import { Doc, H, Note } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/opt-outs")({ ssr: true, head: () => docHead("opt-outs"), component: Page })

function Page() {
  return (
    <Doc slug="opt-outs">
      <H>How a person stops your campaigns</H>
      <p>The person sends one of these words, and nothing else, to your number: <strong>STOP</strong>, <strong>STOP PROMOTIONS</strong>, <strong>UNSUBSCRIBE</strong> or <strong>OPT OUT</strong>. OpenPing marks them as opted out, and later campaigns skip them.</p>
      <p>They can come back by sending <strong>START</strong> or <strong>SUBSCRIBE</strong>.</p>
      <p>You do not have to set this up. It is always on.</p>

      <H>Opt someone out yourself</H>
      <ol>
        <li>Open your contacts and find the person.</li>
        <li>Click <strong>Opt out</strong>. The label changes to <strong>Opted out</strong>.</li>
        <li>To undo it, click <strong>Opt back in</strong>. Do this only if the person asked for it.</li>
      </ol>
      <p>If you opted someone out by hand, they cannot undo it by sending START. Only your team can.</p>

      <H>What the labels mean</H>
      <table>
        <thead><tr><th>Label</th><th>Meaning</th></tr></thead>
        <tbody>
          <tr><td><strong>Subscribed</strong></td><td>Gets your campaigns.</td></tr>
          <tr><td><strong>No marketing</strong></td><td>Stopped marketing messages inside WhatsApp. Marketing campaigns skip them. Other messages, such as order updates, still go.</td></tr>
          <tr><td><strong>Opted out</strong></td><td>Gets no campaigns at all.</td></tr>
        </tbody>
      </table>
      <Note>Add a footer such as “Reply STOP to opt out” to your marketing templates. It is better to lose one contact than to be blocked or reported.</Note>
    </Doc>
  )
}
