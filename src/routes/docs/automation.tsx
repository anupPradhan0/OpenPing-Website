import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, EnterpriseBadge, H, Note, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/automation")({ ssr: true, head: () => docHead("automation"), component: Page })

function Page() {
  return (
    <Doc slug="automation">
      <p>A <strong>flow</strong> is a small plan: when this happens, send that. For example, when someone writes “price”, ask if it is for home or office, then send the right plan.</p>
      <Shot name="automation-list" alt="All your flows. Live flows answer people now." />

      <H>The editor</H>
      <Shot name="automation-editor" alt="Steps on the left, your flow in the middle. Click a step to change it on the right." />
      <ul>
        <li><strong>Steps:</strong> everything you can add. See <D to="automation-steps">All the steps</D>.</li>
        <li><strong>Canvas:</strong> your flow. Drag to move around, scroll to zoom, click <strong>Fit</strong> to see all of it.</li>
        <li><strong>Settings of a step:</strong> open on the right when you click the step.</li>
        <li><strong>Save</strong> keeps your changes. <strong>Live</strong> turns the flow on or off.</li>
      </ul>

      <H>Make a flow that answers a word</H>
      <ol>
        <li>Open <strong>Automation</strong> and click <strong>New flow</strong>. Give it a name at the top.</li>
        <li>Under <strong>Starts when</strong>, choose <strong>Keyword message</strong>.</li>
        <li>On the right, type a keyword, such as <code>hours</code>, and press Enter. Add more words if you want.</li>
        <li>Click the dot under the first step and choose <strong>Text</strong>.</li>
        <li>Type your answer on the right.</li>
        <li>Click <strong>Save</strong>, then turn on <strong>Live</strong>.</li>
        <li>From another phone, send the word to your WhatsApp number and check the answer.</li>
      </ol>

      <H>If it says “to fix”</H>
      <p>A flow with a missing part cannot go live. The list shows, for example, <strong>Off · 1 to fix</strong>. Open the flow and look for the marked step. Usually a message is empty or a step is not connected.</p>

      <H>Change, copy or delete a flow</H>
      <ul>
        <li>To change a flow, open it, edit it and click <strong>Save</strong>.</li>
        <li><strong>Delete</strong> removes it for good.</li>
        <li><strong>Duplicate</strong> makes a copy to change. <EnterpriseBadge /></li>
      </ul>
      <Note>Conditions and handing a chat over to a person are not in the editor yet. Your team can still see and answer every chat in the <D to="inbox">Inbox</D>.</Note>
    </Doc>
  )
}
