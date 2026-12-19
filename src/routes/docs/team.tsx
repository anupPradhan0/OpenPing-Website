import { createFileRoute } from "@tanstack/react-router"

import { Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/team")({ ssr: true, head: () => docHead("team"), component: Page })

function Page() {
  return (
    <Doc slug="team">
      <InShort>
        <ul>
          <li>Give each person their own sign-in. Do not share one password.</li>
          <li>A <strong>role</strong> decides what they see and what they can do.</li>
          <li>Only admins can open this page.</li>
        </ul>
      </InShort>
      <Section title="Add a person">
        <Steps>
          <Step title="Open Team">
            <Shot name="open-team" />
          </Step>
          <Step title="Click Add team member">
            <Shot name="team-click" />
          </Step>
          <Step title="Fill in the form">
            <Shot name="team-form" />
            <p>You can also choose which WhatsApp numbers they can use.</p>
          </Step>
          <Step title="Give them the password in private">
            <p>They can change it in Settings.</p>
          </Step>
        </Steps>
      </Section>
      <Section title="Make a role">
        <Steps>
          <Step title="Click Roles">
            <Shot name="roles-tab" />
          </Step>
          <Step title="Click New role">
            <Shot name="roles-new" />
          </Step>
          <Step title="Choose a starting point">
            <Shot name="roles-form" />
          </Step>
          <Step title="Click Create role" />
        </Steps>
        <table>
          <thead><tr><th>Starting point</th><th>Good for</th></tr></thead>
          <tbody>
            <tr><td><strong>Agent</strong></td><td>People who answer chats</td></tr>
            <tr><td><strong>Marketer</strong></td><td>People who send campaigns</td></tr>
            <tr><td><strong>Builder</strong></td><td>People who build flows</td></tr>
            <tr><td><strong>Everything</strong></td><td>All areas, but not the team or billing</td></tr>
            <tr><td><strong>Blank</strong></td><td>Starting with nothing</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="Good to know">
        <ul>
          <li>Admins can do everything. They do not need a role.</li>
          <li>People see only the parts their role allows.</li>
          <li>A change works at once. They do not need to sign in again.</li>
          <li>To delete a role, first give its people another role.</li>
        </ul>
      </Section>
    </Doc>
  )
}
