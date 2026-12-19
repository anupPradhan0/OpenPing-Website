import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H, Note, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/resellers")({ ssr: true, head: () => docHead("resellers"), component: Page })

function Page() {
  return (
    <Doc slug="resellers">
      <p>A reseller, such as an agency, sets up OpenPing for other businesses. Each client has a separate workspace.</p>
      <Note>You see your clients’ numbers and totals. You never see their chats, contacts or campaigns.</Note>
      <Shot name="reseller-overview" alt="Clients, Overview tab: totals for all clients, and who still has to finish setting up." />

      <H>Add a client</H>
      <ol>
        <li>Open <strong>Clients</strong> and click <strong>New client</strong>.</li>
        <li>Type the business name.</li>
        <li>Type the name and email of their first admin.</li>
        <li>Type a temporary password, or click <strong>Generate</strong>. Share it in private.</li>
        <li>Click <strong>Create client</strong>.</li>
      </ol>
      <Shot name="reseller-new" alt="A new client needs a business name and a first admin." />
      <p>The client then signs in and <D to="connect-whatsapp">connects their own WhatsApp number</D>.</p>

      <H>Follow your clients</H>
      <p>The <strong>All clients</strong> tab lists every client. Click one to see it on the right.</p>
      <Shot name="reseller-clients" alt="Messages, delivery and setup for each client." />
      <p>Click <strong>Open client</strong> for more:</p>
      <ul>
        <li><strong>Overview:</strong> messages, templates and the four setup steps.</li>
        <li><strong>Admins:</strong> add or manage the people who run the workspace.</li>
        <li><strong>Numbers:</strong> their WhatsApp numbers, with quality and limit.</li>
        <li><strong>Settings:</strong> change the client’s name.</li>
        <li><strong>Disable client:</strong> stops the client from using OpenPing. You can enable them again.</li>
      </ul>
      <Shot name="reseller-client" alt="One client. Chats, contacts and campaigns stay private." />
      <p><strong>Export report</strong> downloads the numbers of your clients.</p>

      <H>Set prices for your clients</H>
      <p>Open <strong>Billing</strong>. Nothing is charged here. The page helps you work out your invoices.</p>
      <Shot name="billing-reseller" alt="What you pay, what your clients owe you, and the difference." />
      <table>
        <thead><tr><th>Part</th><th>What it is</th></tr></thead>
        <tbody>
          <tr><td><strong>Payable to the platform</strong></td><td>What you owe for all messages, yours and your clients’.</td></tr>
          <tr><td><strong>Revenue from clients</strong></td><td>What your clients owe you.</td></tr>
          <tr><td><strong>Difference</strong></td><td>Revenue minus your cost. This is what you keep.</td></tr>
          <tr><td><strong>What each client owes you</strong></td><td>The total for each client. Use it for their invoice.</td></tr>
        </tbody>
      </table>
      <ol>
        <li>Scroll to <strong>Price for your clients</strong>.</li>
        <li>Type a price for each type of message. It is the same for all your clients. <strong>Use my cost</strong> fills in what you pay.</li>
        <li>Click <strong>Save price</strong>.</li>
      </ol>
      <Shot name="billing-reseller-prices" alt="What each client owes you, and the prices you set." />
      <p>OpenPing warns you if a price is below your cost. A new price counts only for messages delivered after you save it.</p>
    </Doc>
  )
}
