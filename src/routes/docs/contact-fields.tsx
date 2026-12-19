import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/contact-fields")({ ssr: true, head: () => docHead("contact-fields"), component: Page })

function Page() {
  return (
    <Doc slug="contact-fields">
      <InShort>
        <ul>
          <li>A contact field is your own extra detail, such as plan, city or birthday.</li>
          <li>Use fields to find people, for example everyone in Pune on the Office plan.</li>
          <li>Then send a campaign only to them.</li>
        </ul>
      </InShort>
      <Section title="Make a field">
        <Steps>
          <Step title="Open CRM and click Fields">
            <Shot name="fields-click" />
          </Step>
          <Step title="Click Add field">
            <Shot name="fields-add" />
          </Step>
          <Step title="Give it a name and a type">
            <Shot name="fields-new" />
          </Step>
        </Steps>
        <table>
          <thead><tr><th>Type</th><th>Good for</th></tr></thead>
          <tbody>
            <tr><td><strong>Text</strong></td><td>Words, such as a city</td></tr>
            <tr><td><strong>Number</strong></td><td>Amounts, such as number of orders</td></tr>
            <tr><td><strong>Yes / no</strong></td><td>Something that is true or not, such as VIP</td></tr>
            <tr><td><strong>Date</strong></td><td>A day, such as a birthday</td></tr>
            <tr><td><strong>List</strong></td><td>One choice from your own list, such as Monthly or Quarterly</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="Fill it in">
        <Steps>
          <Step title="Click a person’s name">
            <Shot name="fill-click" />
          </Step>
          <Step title="Change the details and save">
            <Shot name="fill-save" />
          </Step>
        </Steps>
        <Callout kind="tip">To fill in many people at once, <D to="import-contacts">import a file</D>.</Callout>
      </Section>
      <Section title="Find people and message them">
        <Steps>
          <Step title="Click Filter">
            <Shot name="filter-click" />
          </Step>
          <Step title="Say who you want">
            <Shot name="filter-set" />
          </Step>
          <Step title="Tick the people and click Send campaign">
            <p>The box at the top of the list ticks everyone on the page.</p>
          </Step>
        </Steps>
      </Section>
      <Section title="Show a field in the list">
        <p>Click <strong>Columns</strong> and tick the fields you want to see. Click the name of a column to sort by it.</p>
      </Section>
    </Doc>
  )
}
