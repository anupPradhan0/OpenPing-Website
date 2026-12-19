import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/retarget")({ ssr: true, head: () => docHead("retarget"), component: Page })

function Page() {
  return (
    <Doc slug="retarget">
      <H>How to do it</H>
      <ol>
        <li>Open the report of a finished campaign.</li>
        <li>Click <strong>Retarget … failed</strong>. A new campaign opens with the people already chosen.</li>
        <li>Check the groups of people, then click <strong>Continue to message</strong>.</li>
        <li>Check the message and send it, as in <D to="send-a-campaign">Send a campaign</D>.</li>
      </ol>
      <Shot name="campaign-retarget" alt="OpenPing groups the people by reason and ticks the groups worth another try." />

      <H>Which people to pick</H>
      <ul>
        <li><strong>Worth another try</strong> is ticked for you. These failures can pass, such as Meta’s cap on marketing messages.</li>
        <li><strong>Unlikely to work</strong> is not ticked. The number may not be on WhatsApp, or the person stopped marketing messages.</li>
      </ul>
      <p>Wait 24 hours before you try people that Meta capped. If you try earlier, it will probably fail again.</p>

      <H>If you do not see the button</H>
      <ul>
        <li>The campaign is still sending. Wait until it ends.</li>
        <li>Nobody failed.</li>
        <li>Retarget is not turned on for your workspace. Ask the person who runs your OpenPing install.</li>
      </ul>
    </Doc>
  )
}
