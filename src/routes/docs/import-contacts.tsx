import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/import-contacts")({ ssr: true, head: () => docHead("import-contacts"), component: Page })

function Page() {
  return (
    <Doc slug="import-contacts">
      <InShort>
        <ul>
          <li>Use an Excel or CSV file with <strong>one person in each row</strong>.</li>
          <li>You need two columns: <strong>name</strong> and <strong>phone</strong>. Everything else is optional.</li>
          <li>No country code? Fine. A 10-digit number gets <strong>+91</strong> (India) by itself.</li>
        </ul>
      </InShort>
      <Section title="Get your file ready">
        <Steps>
          <Step title="Download the example">
            <p>Open <strong>Campaigns</strong> and click <strong>Sample Excel</strong>, then <strong>Download sample</strong>.</p>
            <Shot name="sample-file" />
          </Step>
          <Step title="Put your people in it">
            <p>Your file must look like this:</p>
            <table>
              <thead><tr><th>name</th><th>country_code</th><th>phone</th><th>coupon</th></tr></thead>
              <tbody>
                <tr><td><strong>Priya</strong></td><td>91</td><td>1234000001</td><td>SAVE10</td></tr>
                <tr><td><strong>Rahul</strong></td><td></td><td>1234000002</td><td>SAVE20</td></tr>
              </tbody>
            </table>
            <p>The first row holds the names of the columns. Do not delete it.</p>
          </Step>
          <Step title="Save it as .xlsx or .csv">
            <p>Old .xls files do not work. In Excel, choose <strong>Save as</strong> and pick .xlsx.</p>
          </Step>
        </Steps>
        <Callout kind="tip">For people outside India, put the country code in its own column, or write the full number, such as +44 and then the number.</Callout>
      </Section>
      <Section title="Import it">
        <Steps>
          <Step title="Open your contacts">
            <p>Click the people icon in the menu.</p>
          </Step>
          <Step title="Click Import CSV">
            <p>It takes Excel files too.</p>
            <Shot name="import-click" />
          </Step>
          <Step title="Choose your file">
            <Shot name="import-file" />
          </Step>
          <Step title="Match the columns">
            <p>Tell OpenPing which column is the <strong>Name</strong> and which is the <strong>Phone number</strong>. Then start the import.</p>
          </Step>
          <Step title="Wait for Done">
            <p>You can leave the page. Big files take some minutes.</p>
            <Shot name="import-done" />
          </Step>
        </Steps>
        <Callout kind="done">the people are in your list. Import the same file again and nobody appears twice.</Callout>
      </Section>
      <Section title="If something goes wrong">
        <table>
          <thead><tr><th>What you see</th><th>What to do</th></tr></thead>
          <tbody>
            <tr><td><strong>The file is refused</strong></td><td>Save it as .xlsx (up to 20 MB) or .csv (up to 500 MB).</td></tr>
            <tr><td><strong>Wrong country code</strong></td><td>Add a country_code column and import again.</td></tr>
            <tr><td><strong>The phone column shows 9.1E+11</strong></td><td>Excel changed the number. Format the column as text, then type the numbers again.</td></tr>
            <tr><td><strong>The file says Expired</strong></td><td>Old files are removed after 7 days, or when their campaign ends. The people stay in your contacts.</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="Import your own columns" ee>
        <p>You can keep extra columns, such as plan or birthday, on each person. For each column, choose a <D to="contact-fields">contact field</D> or make a new one. For a date, also choose how it is written, so 03/04 becomes the right day.</p>
      </Section>
    </Doc>
  )
}
