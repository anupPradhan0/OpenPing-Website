import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, EnterpriseBadge, H, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/contacts")({ ssr: true, head: () => docHead("contacts"), component: Page })

function Page() {
  return (
    <Doc slug="contacts">
      <p>In the open-source edition, open <strong>Contacts</strong> in the menu. In the Enterprise Edition, open <strong>CRM</strong>, then the <strong>Contacts</strong> tab.</p>
      <Shot name="contacts-list" alt="The contact list, with recent imports on the right." />

      <H>What is on the page</H>
      <table>
        <thead><tr><th>Part</th><th>What it is for</th></tr></thead>
        <tbody>
          <tr><td><strong>Add contact</strong></td><td>Adds one person by hand.</td></tr>
          <tr><td><strong>Import CSV</strong></td><td>Adds many people from a file. See <D to="import-contacts">Import contacts</D>.</td></tr>
          <tr><td><strong>Search</strong></td><td>Finds a name, a number or an Instagram name.</td></tr>
          <tr><td><strong>Message</strong></td><td>Opens the person’s chat in the Inbox.</td></tr>
          <tr><td><strong>Opt out, Opt back in</strong></td><td>Stops or allows campaigns to this person. See <D to="opt-outs">Opt-outs</D>.</td></tr>
          <tr><td><strong>Send campaign</strong></td><td>Starts a campaign with the people you ticked.</td></tr>
          <tr><td><strong>Recent imports</strong></td><td>Your last files and whether they are done.</td></tr>
          <tr><td><strong>Fields, Filter, Columns</strong> <EnterpriseBadge /></td><td>Keep and use your own details for each contact. See <D to="contact-fields">Contact fields</D>.</td></tr>
        </tbody>
      </table>

      <H>Add one contact</H>
      <ol>
        <li>Click <strong>Add contact</strong>.</li>
        <li>Type the name, pick the country code, and type the phone number.</li>
        <li>Click <strong>Add contact</strong> to save.</li>
      </ol>
      <Shot name="contacts-add" alt="The Add contact form opens above the list." />

      <H>Message some of your contacts</H>
      <ol>
        <li>Tick the people you want. The box at the top of the list ticks everyone on the page.</li>
        <li>Click <strong>Send campaign to …</strong>.</li>
        <li>Go on from step 1 in <D to="send-a-campaign">Send a campaign</D>.</li>
      </ol>
      <Shot name="contacts-selected" alt="Three people are ticked, so the button says Send campaign to 3." />
    </Doc>
  )
}
