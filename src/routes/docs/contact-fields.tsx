import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H, Note, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/contact-fields")({ ssr: true, head: () => docHead("contact-fields"), component: Page })

function Page() {
  return (
    <Doc slug="contact-fields">
      <H>Make a field</H>
      <ol>
        <li>Open <strong>CRM</strong> and click <strong>Fields</strong>.</li>
        <li>Click <strong>Add field</strong>.</li>
        <li>Type a name and choose a type.</li>
        <li>Click <strong>Add field</strong> to save.</li>
      </ol>
      <Shot name="contacts-field-new" alt="A new field needs a name and a type. Your current fields are below." />
      <table>
        <thead><tr><th>Type</th><th>Use it for</th></tr></thead>
        <tbody>
          <tr><td>Text</td><td>Any words, such as a city or company name.</td></tr>
          <tr><td>Number</td><td>Amounts, such as the number of orders.</td></tr>
          <tr><td>Yes / no</td><td>Something that is true or not, such as VIP.</td></tr>
          <tr><td>Date</td><td>A day, such as a birthday or renewal.</td></tr>
          <tr><td>List</td><td>One choice from your own options, such as Monthly or Quarterly.</td></tr>
        </tbody>
      </table>
      <Note>You cannot change the type later, so choose with care.</Note>

      <H>Fill in the details</H>
      <p>Click a contact’s name, change the fields, then click <strong>Save</strong>. You can also edit them next to a chat in the <D to="inbox">Inbox</D>, or fill them for many people with an <D to="import-contacts">import</D>.</p>
      <Shot name="contacts-view" alt="One contact, with all the fields you made." />

      <H>Find people by their fields</H>
      <ol>
        <li>Click <strong>Filter</strong>.</li>
        <li>Choose a field, a condition and a value. For example: Plan, is any of, Office.</li>
        <li>Click <strong>+ Add a filter</strong> for another condition. People must match all of them.</li>
        <li>Click <strong>Apply</strong>.</li>
      </ol>
      <Shot name="contacts-filter" alt="Filter contacts by any field." />
      <p>Now tick the people and click <strong>Send campaign to …</strong> to message only them.</p>

      <H>Show fields in the list</H>
      <p>Click <strong>Columns</strong> and tick the fields you want to see. Click a column name to sort by it.</p>

      <H>Delete a field</H>
      <p>Open <strong>Fields</strong>, click <strong>Edit</strong> next to the field, then delete it. OpenPing first tells you how many contacts use it. The details in that field are lost.</p>
    </Doc>
  )
}
