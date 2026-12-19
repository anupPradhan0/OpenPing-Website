import { createFileRoute } from "@tanstack/react-router"

import { Doc, H, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/team")({ ssr: true, head: () => docHead("team"), component: Page })

function Page() {
  return (
    <Doc slug="team">
      <p>Only admins can open <strong>Team</strong>.</p>
      <Shot name="team-people" alt="Everyone in your workspace, their role, and when they were last here." />

      <H>Add a person</H>
      <ol>
        <li>Open <strong>Team</strong> and click <strong>Add team member</strong>.</li>
        <li>Type their name and email.</li>
        <li>Type a password, or click <strong>Generate</strong>.</li>
        <li>Choose a <strong>Role</strong>.</li>
        <li>Choose which WhatsApp numbers they can use: all, or only some.</li>
        <li>Click <strong>Add to team</strong>. Give them the password in private. They can change it in Settings.</li>
      </ol>
      <Shot name="team-add" alt="A new team member needs a name, an email, a password and a role." />

      <H>Roles</H>
      <p>A role is a list of things a person may do. Open the <strong>Roles</strong> tab to see yours.</p>
      <Shot name="team-roles" alt="The Roles tab, with a table of what each role can do." />
      <ol>
        <li>Click <strong>New role</strong> and type a name.</li>
        <li>Choose a starting point.</li>
        <li>Turn areas on or off. Open an area to choose each action, such as view, create or delete.</li>
        <li>Click <strong>Create role</strong>.</li>
      </ol>
      <table>
        <thead><tr><th>Starting point</th><th>Good for</th></tr></thead>
        <tbody>
          <tr><td>Agent</td><td>Answers chats.</td></tr>
          <tr><td>Marketer</td><td>Runs campaigns, contacts and templates.</td></tr>
          <tr><td>Builder</td><td>Builds automations.</td></tr>
          <tr><td>Everything</td><td>All areas, but not the team or billing.</td></tr>
          <tr><td>Blank</td><td>Start with nothing turned on.</td></tr>
        </tbody>
      </table>

      <H>Good to know</H>
      <ul>
        <li>Admins can do everything. They do not need a role.</li>
        <li>People see only the menus their role allows.</li>
        <li>A change works on the person’s next click. They do not have to sign in again.</li>
        <li>You cannot delete a role that someone has. Give them another role first.</li>
      </ul>
    </Doc>
  )
}
