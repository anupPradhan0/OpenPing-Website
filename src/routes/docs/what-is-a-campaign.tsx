import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/what-is-a-campaign")({ ssr: true, head: () => docHead("what-is-a-campaign"), component: Page })

function Page() {
  return (
    <Doc slug="what-is-a-campaign">
      <p>A campaign sends the same WhatsApp message to a list of people. Some apps call this a broadcast. It is the same thing.</p>
      <p>It is not a group chat. Each person gets the message in their own private chat with your business. They cannot see who else got it, and their replies come only to you.</p>
      <Shot name="campaigns-list" alt="The Campaigns page: your totals at the top, and every campaign below." />

      <H>When to use one</H>
      <ul>
        <li>Tell customers about a sale or a new product.</li>
        <li>Remind people about a payment, a renewal or an appointment.</li>
        <li>Send an update about orders, opening hours or an event.</li>
      </ul>
      <p>To talk with one person, use the <D to="inbox">Inbox</D>.</p>

      <H>What a campaign is made of</H>
      <ul>
        <li><strong>People.</strong> A contact file you upload, or contacts you pick from your list.</li>
        <li><strong>A template.</strong> A message that Meta has approved. WhatsApp only lets a business message many people with an approved <D to="templates">template</D>.</li>
        <li><strong>A time.</strong> Now, or a day and time you choose.</li>
      </ul>

      <H>The rules</H>
      <ul>
        <li>Send marketing messages only to people who agreed to get them.</li>
        <li>People who <D to="opt-outs">opted out</D> are skipped automatically.</li>
        <li>WhatsApp limits how many people your number can message in 24 hours. See <D to="sending-limits">Sending limits</D>.</li>
      </ul>

      <H>What is on the Campaigns page</H>
      <table>
        <thead><tr><th>Part</th><th>What it is for</th></tr></thead>
        <tbody>
          <tr><td><strong>New campaign</strong></td><td>Starts a new campaign.</td></tr>
          <tr><td><strong>Sample Excel</strong></td><td>Shows how your contact file must look, and lets you download an example.</td></tr>
          <tr><td><strong>Refresh</strong></td><td>Loads the newest numbers.</td></tr>
          <tr><td><strong>Campaigns, Messages sent, Read rate, Scheduled</strong></td><td>Totals for all your campaigns.</td></tr>
          <tr><td><strong>All, Scheduled, Sending, Finished, Needs attention</strong></td><td>Filter the list. Needs attention shows campaigns with a problem.</td></tr>
          <tr><td><strong>Eye icon</strong></td><td>Opens the <D to="campaign-report">campaign report</D>.</td></tr>
        </tbody>
      </table>
      <p>Ready to send one? Go to <D to="send-a-campaign">Send a campaign</D>.</p>
    </Doc>
  )
}
