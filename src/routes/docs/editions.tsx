import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/editions")({ ssr: true, head: () => docHead("editions"), component: Page })

function Page() {
  return (
    <Doc slug="editions">
      <InShort>
        <ul>
          <li><strong>Open source:</strong> free, for one person with one WhatsApp number. You run it yourself.</li>
          <li><strong>Enterprise Edition:</strong> for teams, many numbers, and a sales board.</li>
          <li>Sending campaigns works the same in both.</li>
        </ul>
      </InShort>
      <Section title="What each one has">
        <table>
          <thead><tr><th></th><th>Open source</th><th>Enterprise</th></tr></thead>
          <tbody>
            <tr><td><D to="send-a-campaign">Campaigns</D> and reports</td><td>Yes</td><td>Yes</td></tr>
            <tr><td><D to="contacts">Contacts</D> and Excel files</td><td>Yes</td><td>Yes</td></tr>
            <tr><td><D to="templates">Templates</D></td><td>Yes</td><td>Yes</td></tr>
            <tr><td><D to="inbox">Inbox</D></td><td>Yes</td><td>Yes</td></tr>
            <tr><td><D to="automation">Automation</D> with words</td><td>Yes</td><td>Yes</td></tr>
            <tr><td><D to="api">API</D> for developers</td><td>Yes</td><td>Yes</td></tr>
            <tr><td><strong>WhatsApp numbers</strong></td><td>One</td><td><D to="whatsapp-accounts">Many</D></td></tr>
            <tr><td><strong>People</strong></td><td>One owner</td><td><D to="team">A team with roles</D></td></tr>
            <tr><td><D to="retarget">Retarget failed people</D></td><td>No</td><td>Yes</td></tr>
            <tr><td><D to="contact-fields">Contact fields and filters</D></td><td>No</td><td>Yes</td></tr>
            <tr><td><D to="pipelines">Pipelines</D></td><td>No</td><td>Yes</td></tr>
            <tr><td><D to="campaign-replies">Campaign replies to leads</D></td><td>No</td><td>Yes</td></tr>
            <tr><td><D to="billing">Billing page</D></td><td>No</td><td>Yes</td></tr>
            <tr><td><D to="resellers">Resellers</D> and <D to="white-label">own brand</D></td><td>No</td><td>Yes</td></tr>
          </tbody>
        </table>
        <Callout kind="tip">In the open-source edition, Team, WhatsApp accounts and Billing are in the menu with a lock.</Callout>
      </Section>
      <Section title="Which one do you have?">
        <p>Look at the menu. If Contacts is called <strong>CRM</strong>, you have the Enterprise Edition.</p>
      </Section>
    </Doc>
  )
}
