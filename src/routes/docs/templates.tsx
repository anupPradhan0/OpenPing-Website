import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H, Note, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/templates")({ ssr: true, head: () => docHead("templates"), component: Page })

function Page() {
  return (
    <Doc slug="templates">
      <p>WhatsApp lets you write freely to a person only within 24 hours of their last message. To start a chat, or to send a campaign, you need a template that Meta has approved.</p>
      <Shot name="templates-list" alt="The Templates page. Click a row to see the message on the right." />

      <H>What is on the page</H>
      <table>
        <thead><tr><th>Part</th><th>What it is for</th></tr></thead>
        <tbody>
          <tr><td><strong>New template</strong></td><td>Writes a new message. See <D to="create-a-template">Create a template</D>.</td></tr>
          <tr><td><strong>Sync with Meta</strong></td><td>Gets the newest statuses, and templates you made on Meta’s site.</td></tr>
          <tr><td><strong>Ready to send, In review, Needs attention</strong></td><td>How many templates you have in each state. Click a card to see them.</td></tr>
          <tr><td><strong>Authentication, Marketing, Utility</strong></td><td>Shows only one category.</td></tr>
        </tbody>
      </table>

      <H>Categories</H>
      <ul>
        <li><strong>Marketing:</strong> offers, news and reminders to come back.</li>
        <li><strong>Utility:</strong> updates about something the person did, such as an order.</li>
        <li><strong>Authentication:</strong> login and verification codes.</li>
      </ul>
      <p>Pick the honest one. Meta can change the category if it does not fit, and the price depends on it.</p>

      <H>Statuses</H>
      <table>
        <thead><tr><th>Status</th><th>Meaning</th></tr></thead>
        <tbody>
          <tr><td>In review</td><td>Meta is checking it. This usually takes minutes.</td></tr>
          <tr><td>Approved</td><td>You can send it.</td></tr>
          <tr><td>Rejected</td><td>Meta said no. Click the template to see why, then <strong>Fix and resubmit</strong>.</td></tr>
          <tr><td>In appeal</td><td>Meta is checking a rejection again.</td></tr>
          <tr><td>Paused by Meta</td><td>Many people blocked or reported it. Meta stopped it for now.</td></tr>
          <tr><td>Disabled</td><td>Meta stopped it for good.</td></tr>
        </tbody>
      </table>
      <Shot name="templates-rejected" alt="A rejected template, with Meta’s reason." />

      <H>Quality</H>
      <p>High, Medium or Low quality shows how people react to the template. If it is low, send it to fewer people who want it more, or write a better message.</p>

      <H>Details of one template</H>
      <p>Select a template and click <strong>Details</strong>. There you can send yourself a test, see its history, <strong>Duplicate</strong>, <strong>Edit</strong> or <strong>Delete</strong> it, or click <strong>Use in campaign</strong>.</p>
      <Shot name="templates-details" alt="Template details, with the test, quality and history." />
      <Note>After you delete a template, Meta does not let you use the same name again for 30 days.</Note>
    </Doc>
  )
}
