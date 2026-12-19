import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/campaign-replies")({ ssr: true, head: () => docHead("campaign-replies"), component: Page })

function Page() {
  return (
    <Doc slug="campaign-replies">
      <H>Build it</H>
      <ol>
        <li>Open <strong>Automation</strong> and click <strong>New flow</strong>.</li>
        <li>Under <strong>Starts when</strong>, choose <strong>Reply to a campaign</strong>.</li>
        <li>Tick the campaigns. Any of them counts.</li>
        <li>Under <strong>Counts as a reply for</strong>, choose how long after the campaign a message still counts: 1, 3, 7 or 30 days.
          <Shot name="automation-reply-trigger" alt="Choose the campaigns, and for how long a message counts as a reply." />
        </li>
        <li>Click the dot under the first step and choose <strong>Add to CRM</strong>.</li>
        <li>Choose the <strong>Pipeline</strong> and the <strong>Stage</strong>.
          <Shot name="automation-crm" alt="The Add to CRM step puts the person in the first stage of Sales." />
        </li>
        <li>Click the dot under it, choose <strong>Text</strong>, and write a short thank-you message.</li>
        <li>Click <strong>Save</strong> and turn on <strong>Live</strong>.</li>
      </ol>

      <H>Good to know</H>
      <ul>
        <li>The flow runs once for each person, on their first message. Later messages go to the <D to="inbox">Inbox</D> as usual.</li>
        <li>Someone who is already on the pipeline stays in their stage.</li>
        <li>People who reply STOP are opted out. The flow does not run for them.</li>
      </ul>
      <p>New leads now appear on the <D to="pipelines">pipeline board</D> by themselves.</p>
    </Doc>
  )
}
