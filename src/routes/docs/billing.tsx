import { createFileRoute } from "@tanstack/react-router"

import { Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/billing")({ ssr: true, head: () => docHead("billing"), component: Page })

function Page() {
  return (
    <Doc slug="billing">
      <InShort>
        <ul>
          <li>This page shows <strong>what your messages cost</strong>.</li>
          <li>OpenPing takes no money here. There is no card to add.</li>
          <li>Only delivered messages count. Failed ones are free.</li>
        </ul>
      </InShort>
      <Section title="Read the page">
        <Steps>
          <Step title="Open Billing">
            <Shot name="open-billing" />
          </Step>
          <Step title="Choose the days">
            <Shot name="bill-days" />
          </Step>
          <Step title="Read the total">
            <Shot name="bill-total" />
          </Step>
        </Steps>
      </Section>
      <Section title="How the total is made">
        <p><strong>Number of messages × price of one message.</strong> In the picture: 4,200 marketing messages × $0.015 = $63.00. Add up all types and you get the amount payable.</p>
        <table>
          <thead><tr><th>Type</th><th>What it is</th></tr></thead>
          <tbody>
            <tr><td><strong>Marketing</strong></td><td>Offers and news</td></tr>
            <tr><td><strong>Utility</strong></td><td>Updates, such as orders</td></tr>
            <tr><td><strong>Authentication</strong></td><td>Login codes</td></tr>
            <tr><td><strong>Service</strong></td><td>Normal answers in a chat</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="What counts">
        <ul>
          <li>Only messages that arrived, and that Meta charges for.</li>
          <li>The first 1,000 service messages of each number are free every month. They are not in the list.</li>
          <li>The price is fixed when a message arrives. A new price does not change old totals.</li>
        </ul>
      </Section>
      <Section title="Questions about a price or an invoice">
        <p>Ask the people who give you OpenPing. They set the prices. Team members cannot see this page, only admins can.</p>
      </Section>
    </Doc>
  )
}
