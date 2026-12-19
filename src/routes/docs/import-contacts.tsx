import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/import-contacts")({ ssr: true, head: () => docHead("import-contacts"), component: Page })

function Page() {
  return (
    <Doc slug="import-contacts">
      <H>Prepare the file</H>
      <table>
        <thead><tr><th>name</th><th>country_code</th><th>phone</th><th>coupon</th></tr></thead>
        <tbody>
          <tr><td>Priya</td><td>91</td><td>1234000001</td><td>SAVE10</td></tr>
          <tr><td>Rahul</td><td></td><td>1234000002</td><td>SAVE20</td></tr>
        </tbody>
      </table>
      <ul>
        <li>The first row holds the column names. You can use any names; you match them later.</li>
        <li><strong>Name</strong> and <strong>phone</strong> are required. Everything else is optional.</li>
        <li>No country code is fine for Indian numbers: a 10-digit number gets +91. Your install can use another default code.</li>
        <li>For other countries, add a country code column, or write the code in the phone number, such as <code>+44…</code></li>
        <li>Use <code>.xlsx</code> (up to 20 MB) or <code>.csv</code> (up to 500 MB). For an old <code>.xls</code> file, open it in Excel and save it as <code>.xlsx</code>.</li>
      </ul>

      <H>Import it</H>
      <ol>
        <li>On the contacts page, click <strong>Import CSV</strong>. It takes Excel files too.</li>
        <li>Choose your file.</li>
        <li>Match each detail to a column: <strong>Name</strong>, <strong>Phone number</strong> and, if you have them, the country code, Instagram name and Facebook user ID.</li>
        <li>Start the import. You can leave the page while it runs.</li>
        <li>Look at <strong>Recent imports</strong>. <strong>Done</strong> means all people are in your list.</li>
      </ol>
      <Shot name="contacts-import" alt="Choose a file. The column choices appear after it loads." />

      <H>People you already have</H>
      <p>OpenPing finds people by phone number, so importing the same person again does not make a second contact.</p>

      <H>Why a file says Expired</H>
      <p>OpenPing does not keep old files. A file is removed when its campaign ends, or after 7 days if you never use it. Then you cannot pick it for a campaign, but the people in it stay in your contacts. To use the list again, upload the file again or tick the people on the contacts page.</p>

      <H ee>Import your own columns</H>
      <p>You can put extra columns, such as plan or birthday, into <D to="contact-fields">contact fields</D>. For each column, choose a field or make a new one. For dates, also choose how they are written, so 03/04 becomes the right day.</p>
    </Doc>
  )
}
