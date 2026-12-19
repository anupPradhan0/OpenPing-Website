import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, EnterpriseBadge, H, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/campaign-report")({ ssr: true, head: () => docHead("campaign-report"), component: Page })

function Page() {
  return (
    <Doc slug="campaign-report">
      <p>On the <strong>Campaigns</strong> page, click the eye icon next to a campaign.</p>
      <Shot name="campaign-report" alt="The report of one campaign." />

      <H>The numbers</H>
      <table>
        <thead><tr><th>Card</th><th>Meaning</th></tr></thead>
        <tbody>
          <tr><td><strong>Recipients</strong></td><td>Everyone on the list.</td></tr>
          <tr><td><strong>Sent</strong></td><td>Meta accepted the message. It may not be on the phone yet.</td></tr>
          <tr><td><strong>Delivered</strong></td><td>The message reached the phone.</td></tr>
          <tr><td><strong>Read</strong></td><td>The person opened it. People who turned off read receipts do not count here.</td></tr>
          <tr><td><strong>Failed</strong></td><td>The message did not arrive. The reason is in the list below.</td></tr>
        </tbody>
      </table>
      <p>Delivered and Read arrive a little later than Sent. Click <strong>Refresh</strong> to update the page.</p>

      <H>The list of people</H>
      <p>Filter by status, or search a name or number. The <strong>Note</strong> column says why a message failed.</p>
      <Shot name="campaign-recipients" alt="One row for each person, with the reason for each failure." />
      <table>
        <thead><tr><th>Status</th><th>Meaning</th></tr></thead>
        <tbody>
          <tr><td>Pending</td><td>Not sent yet.</td></tr>
          <tr><td>Sent, Delivered, Read</td><td>The same as the cards above.</td></tr>
          <tr><td>Failed</td><td>Meta could not deliver it.</td></tr>
          <tr><td>Skipped</td><td>OpenPing did not send it, for example because the person opted out.</td></tr>
          <tr><td>Unknown</td><td>Meta did not answer, so OpenPing cannot tell if it was sent.</td></tr>
        </tbody>
      </table>

      <H>The buttons</H>
      <table>
        <thead><tr><th>Button</th><th>What it does</th></tr></thead>
        <tbody>
          <tr><td><strong>Pause</strong></td><td>Stops sending to the people who are still pending.</td></tr>
          <tr><td><strong>Resume … pending</strong></td><td>Sends to the people who are still pending.</td></tr>
          <tr><td><strong>Re-send … unknown</strong></td><td>Tries the unknown ones again. Some people may get the message twice.</td></tr>
          <tr><td><strong>Cancel</strong></td><td>Stops the campaign for good. Messages already sent stay sent.</td></tr>
          <tr><td><strong>Export CSV</strong></td><td>Downloads the list of people with their results.</td></tr>
          <tr><td><strong>Retarget … failed</strong> <EnterpriseBadge /></td><td>Starts a new campaign for the people it did not reach. See <D to="retarget">Retarget failed people</D>.</td></tr>
        </tbody>
      </table>
      <Shot name="campaign-paused" alt="A paused campaign. Resume sends the 14 messages that are left." />

      <H>Campaign status</H>
      <table>
        <thead><tr><th>Status</th><th>Meaning</th></tr></thead>
        <tbody>
          <tr><td>Scheduled</td><td>Waiting for its day and time.</td></tr>
          <tr><td>Queued</td><td>About to start.</td></tr>
          <tr><td>Sending</td><td>Messages are going out now.</td></tr>
          <tr><td>Waiting</td><td>Waiting for room in your daily limit. It goes on by itself.</td></tr>
          <tr><td>Paused</td><td>Stopped until you resume it.</td></tr>
          <tr><td>Send finished</td><td>Every message was tried. Delivered and Read can still go up.</td></tr>
          <tr><td>Cancelled, Failed</td><td>It stopped and will not go on.</td></tr>
        </tbody>
      </table>
    </Doc>
  )
}
