import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/api-reference")({ ssr: true, head: () => docHead("api-reference"), component: Page })

function Page() {
  return (
    <Doc slug="api-reference">
      <InShort>
        <ul>
          <li>Python, Rust and this page write names like <code>create_contact</code>.</li>
          <li>TypeScript and PHP write <code>createContact</code>. Go writes <code>CreateContact</code>.</li>
          <li>What to put in each one is in <D to="api-fields">API fields</D>.</li>
          <li>The API calls a campaign a <strong>broadcast</strong>, and an automation a <strong>flow</strong>.</li>
        </ul>
      </InShort>
      <Section title="Account">
        <p>In <code>AuthApi</code>.</p>
        <table>
          <thead><tr><th>Method</th><th>What it does</th><th>Path</th></tr></thead>
          <tbody>
            <tr><td><code>me</code></td><td>Who the token belongs to</td><td><code>GET /auth/me</code></td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="Contacts">
        <p>In <code>ContactsApi</code>.</p>
        <table>
          <thead><tr><th>Method</th><th>What it does</th><th>Path</th></tr></thead>
          <tbody>
            <tr><td><code>list_contacts</code></td><td>Search and list contacts. <code>q</code> looks in names and numbers</td><td><code>GET /contacts</code></td></tr>
            <tr><td><code>create_contact</code></td><td>Add a contact, or get the one with that number</td><td><code>POST /contacts</code></td></tr>
            <tr><td><code>opt_out_contact</code></td><td>Stop all messages to this person</td><td><code>PUT /contacts/&#123;contact_id&#125;/opt-out</code></td></tr>
            <tr><td><code>opt_in_contact</code></td><td>Allow messages again</td><td><code>DELETE /contacts/&#123;contact_id&#125;/opt-out</code></td></tr>
            <tr><td><code>read_headers</code></td><td>Read the column names of a file. Saves nothing</td><td><code>POST /contacts/uploads/headers</code></td></tr>
            <tr><td><code>create_upload</code></td><td><D to="integrate" hash="import-a-big-list">Import a file</D></td><td><code>POST /contacts/uploads</code></td></tr>
            <tr><td><code>list_uploads</code></td><td>List your imports</td><td><code>GET /contacts/uploads</code></td></tr>
            <tr><td><code>get_upload</code></td><td>See if an import is done</td><td><code>GET /contacts/uploads/&#123;upload_id&#125;</code></td></tr>
          </tbody>
        </table>
        <p>Lists give at most 200 rows. Use <code>limit</code> and <code>offset</code> to get the next ones, until you have <code>total</code>.</p>
      </Section>
      <Section title="Templates">
        <p>In <code>TemplatesApi</code>.</p>
        <table>
          <thead><tr><th>Method</th><th>What it does</th><th>Path</th></tr></thead>
          <tbody>
            <tr><td><code>list_templates</code></td><td>List templates, also those not approved</td><td><code>GET /templates</code></td></tr>
            <tr><td><code>create_template</code></td><td>Send a new template to Meta</td><td><code>POST /templates</code></td></tr>
            <tr><td><code>upload_media_sample</code></td><td>Upload the example file for a template’s header</td><td><code>POST /templates/media</code></td></tr>
            <tr><td><code>sync_templates</code></td><td>Get the newest states from Meta</td><td><code>POST /templates/sync</code></td></tr>
            <tr><td><code>update_template</code></td><td>Change a template. Send the whole template</td><td><code>PUT /templates/&#123;template_id&#125;</code></td></tr>
            <tr><td><code>delete_template</code></td><td>Delete a template</td><td><code>DELETE /templates/&#123;template_id&#125;</code></td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="Campaigns">
        <p>In <code>BroadcastsApi</code>.</p>
        <table>
          <thead><tr><th>Method</th><th>What it does</th><th>Path</th></tr></thead>
          <tbody>
            <tr><td><code>list_sendable_templates</code></td><td>Approved templates, and the blanks each one has</td><td><code>GET /broadcasts/templates</code></td></tr>
            <tr><td><code>daily_allowance</code></td><td>How many people you can still message today</td><td><code>GET /broadcasts/allowance</code></td></tr>
            <tr><td><code>list_broadcasts</code></td><td>List your campaigns</td><td><code>GET /broadcasts</code></td></tr>
            <tr><td><code>create_broadcast</code></td><td>Start a campaign, now or at <code>scheduled_at</code></td><td><code>POST /broadcasts</code></td></tr>
            <tr><td><code>send_test</code></td><td>Send one real test message</td><td><code>POST /broadcasts/test</code></td></tr>
            <tr><td><code>upload_media</code></td><td>Upload a picture, video or document for a campaign</td><td><code>POST /broadcasts/media</code></td></tr>
            <tr><td><code>preview_broadcast</code></td><td>See what one person would get. Sends nothing</td><td><code>POST /broadcasts/preview</code></td></tr>
            <tr><td><code>get_broadcast</code></td><td>One campaign, with each person’s result</td><td><code>GET /broadcasts/&#123;broadcast_id&#125;</code></td></tr>
            <tr><td><code>broadcast_report</code></td><td>Only the numbers: sent, arrived, read</td><td><code>GET /broadcasts/&#123;broadcast_id&#125;/report</code></td></tr>
            <tr><td><code>retry_broadcast</code></td><td>Continue a paused or failed campaign, right away</td><td><code>POST /broadcasts/&#123;broadcast_id&#125;/retry</code></td></tr>
            <tr><td><code>pause_broadcast</code></td><td>Pause a campaign</td><td><code>POST /broadcasts/&#123;broadcast_id&#125;/pause</code></td></tr>
            <tr><td><code>cancel_broadcast</code></td><td>Stop a campaign for good</td><td><code>POST /broadcasts/&#123;broadcast_id&#125;/cancel</code></td></tr>
            <tr><td><code>export_broadcast</code></td><td>The report as a CSV file</td><td><code>GET /broadcasts/&#123;broadcast_id&#125;/export.csv</code></td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="Inbox">
        <p>In <code>InboxApi</code>.</p>
        <table>
          <thead><tr><th>Method</th><th>What it does</th><th>Path</th></tr></thead>
          <tbody>
            <tr><td><code>conversations</code></td><td>List chats. <code>unread</code> shows only new ones</td><td><code>GET /inbox/conversations</code></td></tr>
            <tr><td><code>start_conversation</code></td><td>Open the chat with a contact</td><td><code>POST /inbox/conversations</code></td></tr>
            <tr><td><code>messages</code></td><td>The messages of one chat, with their states</td><td><code>GET /inbox/conversations/&#123;cid&#125;/messages</code></td></tr>
            <tr><td><code>send</code></td><td>Send a text, template or file</td><td><code>POST /inbox/conversations/&#123;cid&#125;/messages</code></td></tr>
            <tr><td><code>read</code></td><td>Mark a chat as read</td><td><code>POST /inbox/conversations/&#123;cid&#125;/read</code></td></tr>
            <tr><td><code>upload</code></td><td>Upload a file to send in a chat</td><td><code>POST /inbox/media</code></td></tr>
            <tr><td><code>download</code></td><td>Get a file from a chat</td><td><code>GET /inbox/media/&#123;asset_id&#125;</code></td></tr>
            <tr><td><code>retry_download</code></td><td>Try again to get a file from WhatsApp</td><td><code>POST /inbox/media/&#123;asset_id&#125;/retry</code></td></tr>
          </tbody>
        </table>
        <p><code>conversations</code> gives a <code>next_cursor</code>. Send it back as <code>cursor</code> to get the next chats.</p>
      </Section>
      <Section title="Automation">
        <p>In <code>FlowsApi</code>.</p>
        <table>
          <thead><tr><th>Method</th><th>What it does</th><th>Path</th></tr></thead>
          <tbody>
            <tr><td><code>list_flows</code></td><td>List flows</td><td><code>GET /flows</code></td></tr>
            <tr><td><code>create_flow</code></td><td>Make a flow</td><td><code>POST /flows</code></td></tr>
            <tr><td><code>node_catalog</code></td><td>Every step a flow can have</td><td><code>GET /flows/node-catalog</code></td></tr>
            <tr><td><code>whatsapp_flows</code></td><td>Your WhatsApp Flows (forms) at Meta</td><td><code>GET /flows/meta/whatsapp-flows</code></td></tr>
            <tr><td><code>catalogs</code></td><td>Your product catalogs at Meta</td><td><code>GET /flows/meta/catalogs</code></td></tr>
            <tr><td><code>catalog_products</code></td><td>The products in a catalog</td><td><code>GET /flows/meta/catalogs/&#123;catalog_id&#125;/products</code></td></tr>
            <tr><td><code>check_graph</code></td><td>Find mistakes in a flow. Saves nothing</td><td><code>POST /flows/check</code></td></tr>
            <tr><td><code>list_media</code></td><td>Files you uploaded for flows</td><td><code>GET /flows/media</code></td></tr>
            <tr><td><code>upload_flow_media</code></td><td>Upload a file for flows</td><td><code>POST /flows/media</code></td></tr>
            <tr><td><code>media_file</code></td><td>Get a flow file</td><td><code>GET /flows/media/&#123;media_id&#125;/file</code></td></tr>
            <tr><td><code>get_flow</code></td><td>One flow</td><td><code>GET /flows/&#123;flow_id&#125;</code></td></tr>
            <tr><td><code>update_flow</code></td><td>Change a flow, or turn it on or off</td><td><code>PATCH /flows/&#123;flow_id&#125;</code></td></tr>
            <tr><td><code>delete_flow</code></td><td>Delete a flow</td><td><code>DELETE /flows/&#123;flow_id&#125;</code></td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="WhatsApp connection">
        <p>In <code>WhatsappApi</code>.</p>
        <table>
          <thead><tr><th>Method</th><th>What it does</th><th>Path</th></tr></thead>
          <tbody>
            <tr><td><code>get_connection</code></td><td>See if a number is connected</td><td><code>GET /whatsapp/connection</code></td></tr>
            <tr><td><code>put_connection</code></td><td>Connect or change the number</td><td><code>PUT /whatsapp/connection</code></td></tr>
            <tr><td><code>delete_connection</code></td><td>Disconnect the number. Sending stops</td><td><code>DELETE /whatsapp/connection</code></td></tr>
            <tr><td><code>embedded_signup</code></td><td>The last step of Meta’s sign-up window</td><td><code>POST /whatsapp/embedded-signup</code></td></tr>
          </tbody>
        </table>
        <Callout kind="warn">Most apps need only <code>get_connection</code>. The others change the number for everyone.</Callout>
      </Section>
      <Section title="Message states">
        <p>The <code>state</code> of one message from <code>messages</code>:</p>
        <table>
          <thead><tr><th>State</th><th>What it means</th></tr></thead>
          <tbody>
            <tr><td><code>QUEUED</code></td><td>It waits in OpenPing</td></tr>
            <tr><td><code>IN_FLIGHT</code></td><td>OpenPing sends it right now</td></tr>
            <tr><td><code>ACCEPTED</code></td><td>Meta has it</td></tr>
            <tr><td><code>SENT</code></td><td>It is on its way to the phone</td></tr>
            <tr><td><code>DELIVERED</code></td><td>It is on the phone</td></tr>
            <tr><td><code>READ</code></td><td>The person opened it. Some people turn this off</td></tr>
            <tr><td><code>FAILED</code></td><td>It did not arrive. The reason is in <code>event</code></td></tr>
            <tr><td><code>UNKNOWN</code></td><td>The connection broke while sending. It may have arrived, so check first</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="Campaign states">
        <p>The <code>status</code> of a campaign says if OpenPing is done sending. It does not say if the messages arrived. For that, read the report.</p>
        <table>
          <thead><tr><th>Status</th><th>What it means</th></tr></thead>
          <tbody>
            <tr><td><code>QUEUED</code></td><td>It starts soon, or at its time</td></tr>
            <tr><td><code>SENDING</code></td><td>It sends now</td></tr>
            <tr><td><code>WAITING</code></td><td>It continues by itself. The reason is in <code>status_reason</code></td></tr>
            <tr><td><code>PAUSED</code></td><td>You or Meta paused it</td></tr>
            <tr><td><code>COMPLETED</code></td><td>OpenPing tried everyone</td></tr>
            <tr><td><code>FAILED</code>, <code>CANCELLED</code></td><td>It stopped</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="Errors">
        <p>An error has a number and a <code>detail</code> that says what is wrong.</p>
        <table>
          <thead><tr><th>Number</th><th>What it means</th><th>What to do</th></tr></thead>
          <tbody>
            <tr><td>400</td><td>A value cannot be used, such as a wrong phone number</td><td>Change the value</td></tr>
            <tr><td>401</td><td>The token is wrong, expired or revoked, or it is for another address</td><td>Check both values in <code>.env</code></td></tr>
            <tr><td>403</td><td>This token may not do this</td><td>Do it in the app, or ask for the permission</td></tr>
            <tr><td>404</td><td>It does not exist, or it is not yours</td><td>Check the id</td></tr>
            <tr><td>409</td><td>Not possible now. For example: the 24 hours are over, the person opted out, or WhatsApp is not connected</td><td>Read <code>detail</code></td></tr>
            <tr><td>422</td><td>A field is missing or wrong</td><td><code>detail</code> names the field</td></tr>
            <tr><td>429</td><td>Too busy</td><td>Wait, then try again</td></tr>
            <tr><td>502</td><td>Meta refused it</td><td>Read <code>detail</code></td></tr>
            <tr><td>503</td><td>A part of OpenPing is down for a moment</td><td>Try again later. If you were sending, check the chat first</td></tr>
          </tbody>
        </table>
        <Callout kind="tip">Reading again is always safe. Sending again is safe only for a campaign with an <code>Idempotency-Key</code>.</Callout>
      </Section>
    </Doc>
  )
}
