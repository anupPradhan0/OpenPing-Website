import { createFileRoute } from "@tanstack/react-router"

import { D, Doc } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/editions")({ ssr: true, head: () => docHead("editions"), component: Page })

function Page() {
  return (
    <Doc slug="editions">
      <p>Both editions send campaigns the same way. The open-source edition is for one person with one number. The Enterprise Edition adds teams, more numbers and a CRM.</p>
      <table>
        <thead><tr><th>Feature</th><th>Open source</th><th>Enterprise</th></tr></thead>
        <tbody>
          <tr><td><D to="send-a-campaign">Campaigns</D>, scheduling and reports</td><td>Yes</td><td>Yes</td></tr>
          <tr><td><D to="contacts">Contacts</D>, imports and opt-outs</td><td>Yes</td><td>Yes</td></tr>
          <tr><td><D to="templates">Templates</D></td><td>Yes</td><td>Yes</td></tr>
          <tr><td><D to="inbox">Inbox</D></td><td>Yes</td><td>Yes</td></tr>
          <tr><td><D to="automation">Automation</D> started by a keyword</td><td>Yes</td><td>Yes</td></tr>
          <tr><td><D to="api">API tokens</D></td><td>Yes</td><td>Yes</td></tr>
          <tr><td>WhatsApp numbers</td><td>One</td><td><D to="whatsapp-accounts">Many</D></td></tr>
          <tr><td>People</td><td>One owner</td><td><D to="team">A team with roles</D></td></tr>
          <tr><td><D to="retarget">Retarget failed people</D></td><td>No</td><td>Yes</td></tr>
          <tr><td><D to="contact-fields">Contact fields and filters</D></td><td>No</td><td>Yes</td></tr>
          <tr><td><D to="pipelines">CRM pipelines</D></td><td>No</td><td>Yes</td></tr>
          <tr><td><D to="campaign-replies">Automation started by a campaign reply</D></td><td>No</td><td>Yes</td></tr>
          <tr><td><D to="billing">Billing page</D></td><td>No</td><td>Yes</td></tr>
          <tr><td><D to="resellers">Resellers</D> and <D to="white-label">your own brand</D></td><td>No</td><td>Yes</td></tr>
        </tbody>
      </table>
      <p>In the open-source edition, Team, WhatsApp accounts and Billing appear in the menu with a lock.</p>
    </Doc>
  )
}
