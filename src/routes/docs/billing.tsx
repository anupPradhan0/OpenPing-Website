import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H, Note, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/billing")({ ssr: true, head: () => docHead("billing"), component: Page })

function Page() {
  return (
    <Doc slug="billing">
      <Note>This page only shows amounts. OpenPing does not take any money here, and there is no card to add.</Note>
      <Shot name="billing-admin" alt="The cost of the last 30 days. Prices here are examples." />

      <H>What is on the page</H>
      <table>
        <thead><tr><th>Part</th><th>What it is</th></tr></thead>
        <tbody>
          <tr><td><strong>Last 7 days, 30 days, 90 days, Custom</strong></td><td>The days you look at. Days start at midnight UTC.</td></tr>
          <tr><td><strong>Amount payable</strong></td><td>The total for those days, before GST.</td></tr>
          <tr><td><strong>Billable messages</strong></td><td>How many messages count.</td></tr>
          <tr><td><strong>By category</strong></td><td>Messages, price for one message, and total, for each type.</td></tr>
        </tbody>
      </table>

      <H>How the amount is made</H>
      <p>For each type: number of messages × price for one message. In the picture, 4,200 marketing messages × $0.015 = $63.00. The amount payable is the sum of all types.</p>
      <table>
        <thead><tr><th>Type</th><th>What it is</th></tr></thead>
        <tbody>
          <tr><td>Marketing</td><td>Offers and news sent with a marketing template.</td></tr>
          <tr><td>Utility</td><td>Updates, such as orders and reminders.</td></tr>
          <tr><td>Authentication</td><td>Login and verification codes.</td></tr>
          <tr><td>Service</td><td>Normal replies in a chat.</td></tr>
        </tbody>
      </table>

      <H>What counts</H>
      <ul>
        <li>Only messages that were delivered and that Meta charges for. Failed messages cost nothing.</li>
        <li>The first 1,000 service messages of each number in a month are free. They are not in the table.</li>
        <li>The price is fixed when the message is delivered. A new price does not change old totals.</li>
      </ul>

      <H>Who sees it</H>
      <p>Admins see this page. Team members do not. The people who provide OpenPing to you set the prices, so ask them about a price or an invoice.</p>
      <p>Resellers see a different page. See <D to="resellers">Resellers</D>.</p>
    </Doc>
  )
}
