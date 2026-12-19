import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/campaign-report")({ ssr: true, head: () => docHead("campaign-report"), component: Page })

function Page() {
  return (
    <Doc slug="campaign-report">
      <InShort>
        <ul>
          <li>The report shows who got your message, who read it, and who did not.</li>
          <li><strong>Sent</strong> means Meta took the message. <strong>Delivered</strong> means it is on the phone.</li>
          <li>Delivered and Read arrive later, so click <strong>Refresh</strong> after some minutes.</li>
        </ul>
      </InShort>
      <Section title="Open a report">
        <Steps>
          <Step title="Find your campaign">
            <p>Open <strong>Campaigns</strong> in the menu.</p>
          </Step>
          <Step title="Click the eye">
            <Shot name="report-eye" />
          </Step>
        </Steps>
      </Section>
      <Section title="Understand the numbers">
        <Shot name="report-cards" />
      </Section>
      <Section title="See each person">
        <p>Scroll down to the list of people.</p>
        <Shot name="report-people" />
        <table>
          <thead><tr><th>Status</th><th>Meaning</th></tr></thead>
          <tbody>
            <tr><td><strong>Pending</strong></td><td>Not sent yet</td></tr>
            <tr><td><strong>Sent, Delivered, Read</strong></td><td>See above</td></tr>
            <tr><td><strong>Failed</strong></td><td>Meta could not deliver it</td></tr>
            <tr><td><strong>Skipped</strong></td><td>OpenPing did not send it, for example because the person opted out</td></tr>
            <tr><td><strong>Unknown</strong></td><td>Meta did not answer, so nobody knows if it was sent</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="Stop, continue or try again">
        <Shot name="report-buttons" />
        <ul>
          <li><strong>Pause</strong> appears while messages go out. It stops the rest until you click Resume.</li>
          <li><strong>Re-send unknown</strong> tries the unknown ones again. Some people may get the message twice.</li>
          <li><strong>Retarget failed</strong> sends again to people you did not reach. Only in the Enterprise Edition. See <D to="retarget">Retarget failed people</D>.</li>
        </ul>
      </Section>
      <Section title="What the campaign status means">
        <table>
          <thead><tr><th>Status</th><th>Meaning</th></tr></thead>
          <tbody>
            <tr><td><strong>Scheduled</strong></td><td>Waits for its day and time</td></tr>
            <tr><td><strong>Queued</strong></td><td>About to start</td></tr>
            <tr><td><strong>Sending</strong></td><td>Messages go out now</td></tr>
            <tr><td><strong>Waiting</strong></td><td>Waits for room in your daily limit. It goes on by itself</td></tr>
            <tr><td><strong>Paused</strong></td><td>Stopped until you click Resume</td></tr>
            <tr><td><strong>Send finished</strong></td><td>Every message was tried. Delivered and Read can still go up</td></tr>
            <tr><td><strong>Cancelled or Failed</strong></td><td>It stopped and will not go on</td></tr>
          </tbody>
        </table>
      </Section>
    </Doc>
  )
}
