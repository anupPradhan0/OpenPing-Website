import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/whatsapp-accounts")({ ssr: true, head: () => docHead("whatsapp-accounts"), component: Page })

function Page() {
  return (
    <Doc slug="whatsapp-accounts">
      <Shot name="numbers-list" alt="All your numbers, with messages sent today and the daily limit." />
      <p>Meta groups numbers into <strong>accounts</strong>, usually one for each brand. One account can have many numbers.</p>

      <H>Add a number</H>
      <ol>
        <li>Open <strong>WhatsApp accounts</strong> and click <strong>Add a number</strong>.</li>
        <li>Choose an account you already have, or <strong>Connect a new account</strong>.</li>
        <li>For a new account, paste the WhatsApp Business Account ID, the access token and the app secret. <D to="connect-whatsapp">Where to find them</D>.</li>
        <li>Click <strong>Find my numbers</strong>.</li>
        <li>Choose the number and click <strong>Connect</strong>.</li>
      </ol>
      <Shot name="numbers-add" alt="Add the number to an account you have, or connect a new one." />

      <H>Check a number</H>
      <p>Click a number to open it.</p>
      <Shot name="numbers-detail" alt="One number: is it working, its limits, and who can use it." />
      <table>
        <thead><tr><th>Part</th><th>What it tells you</th></tr></thead>
        <tbody>
          <tr><td><strong>Messages are arriving</strong></td><td>Meta sends news about your messages to OpenPing. If not, check the webhook.</td></tr>
          <tr><td><strong>Connection to Meta works</strong></td><td>Your access token is still good.</td></tr>
          <tr><td><strong>Business verified</strong></td><td>Meta checked your business. This allows higher limits.</td></tr>
          <tr><td><strong>Quality</strong></td><td>How people react to your messages. Low means many blocks or reports.</td></tr>
          <tr><td><strong>Daily limit</strong></td><td>How many people the number can message in 24 hours. See <D to="sending-limits">Sending limits</D>.</td></tr>
          <tr><td><strong>Who can use it</strong></td><td>The people with access. Change it on the <D to="team">Team</D> page.</td></tr>
        </tbody>
      </table>
      <p><strong>Sync</strong> gets the newest details from Meta. <strong>Remove number</strong> disconnects it from OpenPing. It does not delete the number on Meta.</p>

      <H>Choose the number you work with</H>
      <p>Pick the number in the bar at the top of the screen. The Inbox, the campaigns and the templates then belong to that number.</p>
    </Doc>
  )
}
