import { createFileRoute } from "@tanstack/react-router"

import { Callout, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/templates")({ ssr: true, head: () => docHead("templates"), component: Page })

function Page() {
  return (
    <Doc slug="templates">
      <InShort>
        <ul>
          <li>A template is a message that <strong>Meta has checked and approved</strong>.</li>
          <li>You need one to send a campaign, or to write to someone who has been quiet for more than 24 hours.</li>
          <li>Meta’s check usually takes some minutes.</li>
        </ul>
      </InShort>
      <Section title="What is on the page">
        <Shot name="tpl-page" />
      </Section>
      <Section title="What the status means">
        <table>
          <thead><tr><th>Status</th><th>Meaning</th><th>What to do</th></tr></thead>
          <tbody>
            <tr><td><strong>In review</strong></td><td>Meta is checking it</td><td>Wait some minutes</td></tr>
            <tr><td><strong>Approved</strong></td><td>You can send it</td><td>Use it</td></tr>
            <tr><td><strong>Rejected</strong></td><td>Meta said no</td><td>Fix it, see below</td></tr>
            <tr><td><strong>In appeal</strong></td><td>Meta is checking a “no” again</td><td>Wait</td></tr>
            <tr><td><strong>Paused by Meta</strong></td><td>Many people blocked or reported it</td><td>Write a better message</td></tr>
            <tr><td><strong>Disabled</strong></td><td>Meta stopped it for good</td><td>Make a new one</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="Fix a rejected template">
        <Steps>
          <Step title="Click the template">
            <Shot name="rej-click" />
          </Step>
        </Steps>
      </Section>
      <Section title="Use, copy or delete a template">
        <Steps>
          <Step title="Select a template and click Details">
            <Shot name="tpl-details" />
            <p>Scroll down for <strong>Duplicate</strong>, <strong>Edit</strong> and <strong>Delete</strong>.</p>
          </Step>
        </Steps>
        <Callout kind="warn">After you delete a template, you cannot use the same name again for 30 days.</Callout>
      </Section>
      <Section title="The three categories">
        <ul>
          <li><strong>Marketing:</strong> offers, news and reminders to come back.</li>
          <li><strong>Utility:</strong> updates about something the person did, such as an order.</li>
          <li><strong>Authentication:</strong> login codes.</li>
        </ul>
        <p>Choose the honest one. Meta can change it, and the price depends on it.</p>
      </Section>
    </Doc>
  )
}
