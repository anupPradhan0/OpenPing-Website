import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/settings")({ ssr: true, head: () => docHead("settings"), component: Page })

function Page() {
  return (
    <Doc slug="settings">
      <Shot name="settings" alt="The Settings page. Click a row to change it." />
      <table>
        <thead><tr><th>Part</th><th>What you can do</th></tr></thead>
        <tbody>
          <tr><td><strong>Edit profile</strong></td><td>Change your name, email or phone number.</td></tr>
          <tr><td><strong>Email, Phone</strong></td><td>Your contact details, and whether they are verified.</td></tr>
          <tr><td><strong>Password</strong></td><td>Click <strong>Change</strong>. This also stops all your <D to="api">API tokens</D>.</td></tr>
          <tr><td><strong>Signed in on</strong></td><td>Click <strong>Manage</strong> to see every device that is signed in.</td></tr>
          <tr><td><strong>WhatsApp</strong></td><td>Shows whether your number can send. Live means yes.</td></tr>
          <tr><td><strong>Business</strong></td><td>Your business name, website, address and time zone. Use the same details as on Meta.</td></tr>
          <tr><td><strong>API and SDKs</strong></td><td>Make tokens for your own code. See <D to="api">API</D>.</td></tr>
          <tr><td><strong>Workspace</strong></td><td>Your WhatsApp connection, and your <D to="team">team</D> in the Enterprise Edition.</td></tr>
        </tbody>
      </table>

      <H>If you lost a device</H>
      <ol>
        <li>Open <strong>Settings</strong> and click <strong>Manage</strong> next to <strong>Signed in on</strong>.</li>
        <li>Click <strong>Log out</strong> next to the device, or <strong>Log out everywhere else</strong>.</li>
        <li>Change your password.</li>
      </ol>
    </Doc>
  )
}
