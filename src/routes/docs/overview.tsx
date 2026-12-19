import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, EnterpriseBadge, H, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/overview")({ ssr: true, head: () => docHead("overview"), component: Page })

function Page() {
  return (
    <Doc slug="overview">
      <Shot name="overview" alt="The top of the Overview page." />
      <table>
        <thead><tr><th>Part</th><th>What it tells you</th></tr></thead>
        <tbody>
          <tr><td><strong>Messages sent, Delivered, Read</strong></td><td>Totals for all your campaigns.</td></tr>
          <tr><td><strong>Unread chats</strong></td><td>People who wait for an answer. Click the arrow to open the <D to="inbox">Inbox</D>.</td></tr>
          <tr><td><strong>Message analytics</strong></td><td>Messages for each day of this week.</td></tr>
          <tr><td><strong>Up next</strong></td><td>Your next scheduled campaign.</td></tr>
          <tr><td><strong>Recent campaigns, Recent conversations</strong></td><td>The newest ones. Click one to open it.</td></tr>
          <tr><td><strong>Delivery health</strong></td><td>How much of what you sent was read, not read, or failed.</td></tr>
          <tr><td><strong>WhatsApp number</strong></td><td>Your number, and how much of the <D to="sending-limits">daily limit</D> you used.</td></tr>
        </tbody>
      </table>
      <Shot name="overview-bottom" alt="Further down: conversations, delivery health and your number." />

      <H>The bar at the top</H>
      <ul>
        <li><strong>Search everything:</strong> jumps to a page, person or campaign. The shortcut is Ctrl + K, or ⌘ + K on a Mac.</li>
        <li><strong>Moon:</strong> switches between light and dark.</li>
        <li><strong>Envelope:</strong> opens your unread chats.</li>
        <li><strong>Number:</strong> chooses which WhatsApp number you work with. <EnterpriseBadge /></li>
      </ul>
      <p>In the Enterprise Edition, people see only the parts their <D to="team">role</D> allows.</p>
    </Doc>
  )
}
