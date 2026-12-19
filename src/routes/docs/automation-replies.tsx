import { createFileRoute } from "@tanstack/react-router"

import { Doc, H, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/automation-replies")({ ssr: true, head: () => docHead("automation-replies"), component: Page })

function Page() {
  return (
    <Doc slug="automation-replies">
      <H>What happens after a step</H>
      <p>Click a step and scroll to <strong>Next step</strong> on the right.</p>
      <table>
        <thead><tr><th>Choice</th><th>What it does</th></tr></thead>
        <tbody>
          <tr><td><strong>Right away</strong></td><td>Goes on as soon as the message is sent.</td></tr>
          <tr><td><strong>After a pause</strong></td><td>Waits from 1 minute to 30 days, then goes on.</td></tr>
          <tr><td><strong>When they reply</strong></td><td>Waits for an answer. Only for steps that ask something.</td></tr>
        </tbody>
      </table>

      <H>A path for each answer</H>
      <p>With <strong>When they reply</strong>, the step has a dot for each path. Click a dot to add what comes next, or drag it to another step.</p>
      <Shot name="automation-buttons" alt="Reply buttons: Home and Office each have their own path." />
      <ul>
        <li><strong>Each button or choice:</strong> the person tapped it.</li>
        <li><strong>Something else:</strong> the person typed something different.</li>
        <li><strong>No answer:</strong> they did not reply in time. Choose 30 minutes, 1, 4 or 23 hours.</li>
        <li><strong>Couldn’t send:</strong> the message did not go out.</li>
      </ul>
      <p>A path with nothing on it just ends there.</p>

      <H>Use a person’s name</H>
      <ol>
        <li>Click a step with a message.</li>
        <li>Click <strong>Insert variable</strong> and choose, for example, <strong>First name</strong>.</li>
        <li>Choose a word to use when the name is missing, such as “there”.</li>
      </ol>
      <p>It appears as <code>{"{{contact.first_name|there}}"}</code>. Priya gets “Hi Priya”. Someone without a name gets “Hi there”.</p>

      <H>Use their answer later</H>
      <ol>
        <li>In a step that asks something, find <strong>Save the answer</strong> and type a name, such as <code>team_size</code>.</li>
        <li>In a later step, click <strong>Insert variable</strong> and choose it.</li>
      </ol>
      <p>The answer is kept only while this flow runs for this person.</p>

      <H>If the 24 hours are over</H>
      <p>After a long pause, WhatsApp may not allow a normal message. Open <strong>More settings</strong> in the step and choose: send a template, skip the step, or take the Couldn’t send path.</p>
    </Doc>
  )
}
