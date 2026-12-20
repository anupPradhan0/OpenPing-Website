import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/api-fields")({ ssr: true, head: () => docHead("api-fields"), component: Page })

function Page() {
  return (
    <Doc slug="api-fields">
      <InShort>
        <ul>
          <li>This page has the names that the API uses, such as <code>template_id</code>.</li>
          <li>When you send, Python, PHP and Rust use the same names. TypeScript writes <code>templateId</code>, and Go writes <code>SetTemplateId</code>.</li>
          <li>What you get back has the names on this page in every language.</li>
        </ul>
      </InShort>
      <Section title="Contacts">
        <p>Send this to <code>create_contact</code>:</p>
        <table>
          <thead><tr><th>Field</th><th>Needed</th><th>What it is</th></tr></thead>
          <tbody>
            <tr><td><code>name</code></td><td>Yes</td><td>The person’s name</td></tr>
            <tr><td><code>phone.country_code</code></td><td>Yes</td><td>Such as <code>91</code></td></tr>
            <tr><td><code>phone.number</code></td><td>Yes</td><td>The number without the country code</td></tr>
            <tr><td><code>instagram_username</code>, <code>facebook_user_id</code></td><td>No</td><td>Text you can use in a template</td></tr>
          </tbody>
        </table>
        <p>You get <code>contact</code> back. <code>list_contacts</code> gives <code>contacts</code> and <code>total</code>. Each contact has:</p>
        <table>
          <thead><tr><th>Field</th><th>What it is</th></tr></thead>
          <tbody>
            <tr><td><code>id</code></td><td>Save this one</td></tr>
            <tr><td><code>name</code>, <code>phone</code></td><td>As you sent them</td></tr>
            <tr><td><code>phone_digits</code></td><td>The full number, such as <code>911234000001</code></td></tr>
            <tr><td><code>opted_out</code></td><td>True: OpenPing sends nothing to this person. Only in <code>list_contacts</code></td></tr>
            <tr><td><code>marketing_stopped</code></td><td>True: the person stopped marketing messages in WhatsApp. Other templates still work. Only in <code>list_contacts</code></td></tr>
          </tbody>
        </table>
        <Callout kind="tip">If the number is already a contact, you get that contact, with its old name.</Callout>
      </Section>
      <Section title="Messages you send">
        <p>The <code>type</code> in <code>send</code> decides what else you need:</p>
        <table>
          <thead><tr><th>Type</th><th>Also send</th></tr></thead>
          <tbody>
            <tr><td><code>text</code></td><td><code>text</code>, at most 4,096 letters</td></tr>
            <tr><td><code>template</code></td><td><code>template_id</code>, and <code>variables</code> if it has blanks. See <D to="integrate" hash="fill-in-the-blanks-of-a-template">how to fill them in</D></td></tr>
            <tr><td><code>image</code>, <code>video</code>, <code>document</code></td><td><code>asset_id</code> from <code>upload</code>. You can add a caption in <code>text</code>, at most 1,024 letters</td></tr>
            <tr><td><code>audio</code>, <code>sticker</code></td><td><code>asset_id</code> only</td></tr>
            <tr><td><code>reaction</code></td><td><code>emoji</code>, and the message’s id in <code>reply_to</code>. It works only if <code>reactions_enabled</code> is true for the chat</td></tr>
          </tbody>
        </table>
        <p>These work with every type:</p>
        <table>
          <thead><tr><th>Field</th><th>What it does</th></tr></thead>
          <tbody>
            <tr><td><code>reply_to</code></td><td>Answers one message. Give that message’s <code>id</code></td></tr>
            <tr><td><code>resend_of</code></td><td>Sends a failed message again. Give the <code>id</code> of the failed one. A second try with the same id is refused, so nobody gets it twice</td></tr>
            <tr><td><code>confirm_duplicate_risk</code></td><td>Set it to true to send a message again when its state is <code>UNKNOWN</code>. The person can get it twice</td></tr>
          </tbody>
        </table>
        <p>You get <code>message_id</code> and <code>state</code> back. Everything except a template needs a message from the person in the last 24 hours.</p>
      </Section>
      <Section title="Chats">
        <p>Each chat in <code>conversations</code> has:</p>
        <table>
          <thead><tr><th>Field</th><th>What it is</th></tr></thead>
          <tbody>
            <tr><td><code>id</code></td><td>The chat. Use it in <code>messages</code>, <code>send</code> and <code>read</code></td></tr>
            <tr><td><code>contact_id</code>, <code>phone</code>, <code>profile_name</code></td><td>The person</td></tr>
            <tr><td><code>can_reply</code></td><td>True while you may send text and files</td></tr>
            <tr><td><code>unread_count</code>, <code>read_seq</code></td><td>How many new messages, and the number of the last one you read</td></tr>
            <tr><td><code>last_inbound_at</code>, <code>last_activity_at</code></td><td>When they last wrote, and when anything last happened</td></tr>
            <tr><td><code>preview</code></td><td>The text of the last message</td></tr>
            <tr><td><code>replies_enabled</code>, <code>media_enabled</code>, <code>reactions_enabled</code></td><td>What this OpenPing can send</td></tr>
          </tbody>
        </table>
        <p><code>messages</code> gives the newest messages, the oldest of them first. For older ones, send <code>before_seq</code> from the answer. When it is empty, there are no more. Each message has:</p>
        <table>
          <thead><tr><th>Field</th><th>What it is</th></tr></thead>
          <tbody>
            <tr><td><code>id</code>, <code>seq</code></td><td>The message, and its place in the chat</td></tr>
            <tr><td><code>direction</code></td><td><code>IN</code> is from the person. <code>OUT</code> is from you</td></tr>
            <tr><td><code>content.type</code>, <code>content.text</code></td><td>What kind of message it is, and its text</td></tr>
            <tr><td><code>state</code></td><td>For <code>OUT</code> messages. See <D to="api-reference" hash="message-states">message states</D></td></tr>
            <tr><td><code>event.error</code></td><td>Why it failed</td></tr>
            <tr><td><code>resendable</code></td><td>True: you can send it again with <code>resend_of</code></td></tr>
            <tr><td><code>media</code></td><td>The file: <code>id</code>, <code>state</code>, <code>kind</code>, <code>mime</code>, <code>filename</code> and <code>size</code>. Empty if there is none</td></tr>
            <tr><td><code>created_at</code></td><td>The time</td></tr>
          </tbody>
        </table>
        <p>To mark a chat as read, send its <code>through_seq</code> to <code>read</code>.</p>
      </Section>
      <Section title="Campaigns">
        <p>Send this to <code>create_broadcast</code>:</p>
        <table>
          <thead><tr><th>Field</th><th>Needed</th><th>What it is</th></tr></thead>
          <tbody>
            <tr><td><code>name</code></td><td>Yes</td><td>Only you see it. At most 120 letters</td></tr>
            <tr><td><code>template_id</code></td><td>Yes</td><td>From <code>list_sendable_templates</code></td></tr>
            <tr><td><code>contact_ids</code>, <code>upload_id</code> or <code>upload_ids</code></td><td>One of them</td><td>Who gets it: contacts, one imported file, or at most 20 files. A person in two files gets it once</td></tr>
            <tr><td><code>variables</code></td><td>If the template has blanks</td><td>See <D to="integrate" hash="fill-in-the-blanks-of-a-template">how to fill them in</D></td></tr>
            <tr><td><code>scheduled_at</code></td><td>No</td><td>When to start, with a time zone: <code>2027-01-01T09:00:00+05:30</code>. Leave it out to start now. With a file in the header, at most 28 days from now</td></tr>
            <tr><td><code>on_limit</code></td><td>No</td><td>What to do at Meta’s daily limit. <code>wait</code> sends the rest later. <code>skip</code> leaves them out. It is <code>wait</code> if you leave it out</td></tr>
            <tr><td><code>retry_held_back</code></td><td>No</td><td>True: if Meta holds back a marketing message, try that person once more after 24 hours</td></tr>
          </tbody>
        </table>
        <p>You get <code>broadcast</code> back, with its <code>id</code>, <code>status</code> and <code>total</code>. <code>skipped</code> says how many people opted out and will not get it.</p>
        <p><code>broadcast_report</code> gives:</p>
        <table>
          <thead><tr><th>Field</th><th>What it is</th></tr></thead>
          <tbody>
            <tr><td><code>total</code></td><td>Everyone in the campaign</td></tr>
            <tr><td><code>delivered_total</code></td><td>It is on their phone, opened or not</td></tr>
            <tr><td><code>read_total</code></td><td>They opened it</td></tr>
            <tr><td><code>counts</code></td><td>How many are <code>PENDING</code>, <code>IN_FLIGHT</code>, <code>SENT</code>, <code>DELIVERED</code>, <code>READ</code>, <code>FAILED</code> or <code>SKIPPED</code>. Each person is in one of them. One with nobody in it can be left out</td></tr>
          </tbody>
        </table>
        <p><code>get_broadcast</code> also gives <code>recipients</code>: the <code>contact_id</code>, <code>name</code>, <code>phone</code>, <code>status</code> and <code>error_label</code> of each person. Use <code>status</code> and <code>q</code> to find some of them.</p>
        <p><code>daily_allowance</code> gives <code>limit</code>, <code>used</code> and <code>available</code>. If <code>known</code> is false, Meta did not say the limit.</p>
        <Callout kind="tip">To try a template first, call <code>preview_broadcast</code> with a <code>contact_id</code>. It sends nothing. <code>send_test</code> sends one real message to a <code>contact_id</code> or a <code>phone</code>.</Callout>
      </Section>
      <Section title="Contact files">
        <p><code>create_upload</code> and <code>get_upload</code> give an <code>upload</code> with:</p>
        <table>
          <thead><tr><th>Field</th><th>What it is</th></tr></thead>
          <tbody>
            <tr><td><code>id</code></td><td>Use it as <code>upload_id</code> in a campaign</td></tr>
            <tr><td><code>status</code></td><td><code>IMPORTING</code>, then <code>DONE</code> or <code>FAILED</code>. <code>EXPIRED</code> means you must import the file again</td></tr>
            <tr><td><code>rows_done</code>, <code>rows_total</code></td><td>How far it is</td></tr>
            <tr><td><code>contacts</code></td><td>How many different people are in the file</td></tr>
            <tr><td><code>columns</code></td><td>The columns a template can use, such as <code>contact.city</code></td></tr>
          </tbody>
        </table>
        <p>OpenPing clears a file that no campaign uses after 7 days. The contacts stay.</p>
      </Section>
      <Section title="Templates">
        <p>Send this to <code>create_template</code>. A button or header can need more fields, and a 422 error names them.</p>
        <table>
          <thead><tr><th>Field</th><th>Needed</th><th>What it is</th></tr></thead>
          <tbody>
            <tr><td><code>name</code></td><td>Yes</td><td>Small letters, numbers and <code>_</code> only</td></tr>
            <tr><td><code>category</code></td><td>Yes</td><td><code>UTILITY</code>, <code>MARKETING</code> or <code>AUTHENTICATION</code></td></tr>
            <tr><td><code>language</code></td><td>No</td><td>Such as <code>en_US</code> or <code>hi</code>. It is <code>en_US</code> if you leave it out</td></tr>
            <tr><td><code>body</code></td><td>Yes, but not for a login code</td><td><code>text</code>, at most 1,024 letters, and <code>examples</code>: one for each blank. The text cannot start or end with a blank</td></tr>
            <tr><td><code>parameter_format</code></td><td>No</td><td><code>NAMED</code> for blanks such as <code>{"{{order}}"}</code>. Without it, use <code>{"{{1}}"}</code>, <code>{"{{2}}"}</code></td></tr>
            <tr><td><code>header</code></td><td>No</td><td><code>format</code> is <code>TEXT</code>, <code>IMAGE</code>, <code>VIDEO</code>, <code>DOCUMENT</code> or <code>LOCATION</code>. Text goes in <code>text</code>. For a file, put the <code>handle</code> from <code>upload_media_sample</code> in <code>example</code></td></tr>
            <tr><td><code>footer</code></td><td>No</td><td><code>text</code>, at most 60 letters, without blanks</td></tr>
            <tr><td><code>buttons</code></td><td>No</td><td>At most 10. See below</td></tr>
            <tr><td><code>authentication</code></td><td>For a login code</td><td>Also set <code>template_type</code> to <code>AUTHENTICATION</code>. Leave out the body, header, footer and buttons</td></tr>
          </tbody>
        </table>
        <p>Each button has a <code>type</code>:</p>
        <table>
          <thead><tr><th>Type</th><th>Fields</th></tr></thead>
          <tbody>
            <tr><td><code>QUICK_REPLY</code></td><td><code>text</code></td></tr>
            <tr><td><code>URL</code></td><td><code>text</code>, <code>url</code>. If the link ends with <code>{"{{1}}"}</code>, also a full link in <code>example</code>. At most 2</td></tr>
            <tr><td><code>PHONE_NUMBER</code></td><td><code>text</code>, <code>phone_number</code>. At most 1</td></tr>
            <tr><td><code>COPY_CODE</code></td><td><code>example</code>, at most 15 letters. At most 1</td></tr>
            <tr><td><code>FLOW</code></td><td><code>text</code>, <code>flow_id</code>, <code>navigate_screen</code>. At most 1</td></tr>
            <tr><td><code>VOICE_CALL</code></td><td><code>text</code>. At most 1</td></tr>
          </tbody>
        </table>
        <p>The text on a button is at most 25 letters.</p>
        <p>You get <code>template</code> back. Its <code>status</code> is <code>PENDING</code>, then <code>APPROVED</code> or <code>REJECTED</code>. Meta can later make it <code>PAUSED</code> or <code>DISABLED</code>. <code>DRAFT</code> means it did not go to Meta, because WhatsApp is not connected.</p>
        <Callout kind="warn">OpenPing sends only standard templates. You can make login code, carousel, catalog and limited-time offer templates, but <code>sendable</code> stays false and <code>reason</code> says why.</Callout>
      </Section>
      <Section title="Files">
        <p>OpenPing checks the type and the size. Files for a chat go to <code>upload</code>, with one of these kinds:</p>
        <table>
          <thead><tr><th>Kind</th><th>Types</th><th>Largest size</th></tr></thead>
          <tbody>
            <tr><td><code>image</code></td><td>JPEG, PNG</td><td>5 MB</td></tr>
            <tr><td><code>video</code></td><td>MP4, 3GP</td><td>16 MB</td></tr>
            <tr><td><code>audio</code></td><td>AAC, AMR, MP3, M4A, OGG with Opus</td><td>16 MB</td></tr>
            <tr><td><code>document</code></td><td>PDF, Word, Excel, PowerPoint, plain text</td><td>100 MB</td></tr>
            <tr><td><code>sticker</code></td><td>WebP</td><td>500 KB if it moves, 100 KB if not</td></tr>
          </tbody>
        </table>
        <p>Files for a campaign go to <code>upload_media</code>: JPEG, PNG, MP4, 3GP or PDF, with the same sizes. You get a <code>media_id</code> for the header. The example file for a new template goes to <code>upload_media_sample</code>. These three are not the same: an id from one does not work in another.</p>
      </Section>
      <Section title="Lists">
        <table>
          <thead><tr><th>Method</th><th>You can send</th><th>Most rows</th></tr></thead>
          <tbody>
            <tr><td><code>list_contacts</code></td><td><code>q</code>, <code>sort</code> (<code>id</code> or <code>name</code>), <code>order</code> (<code>asc</code> or <code>desc</code>), <code>limit</code>, <code>offset</code></td><td>200</td></tr>
            <tr><td><code>list_templates</code></td><td><code>status</code>, <code>limit</code>, <code>offset</code></td><td>200</td></tr>
            <tr><td><code>list_broadcasts</code>, <code>list_uploads</code></td><td><code>limit</code>, <code>offset</code></td><td>200</td></tr>
            <tr><td><code>get_broadcast</code></td><td><code>status</code>, <code>q</code>, <code>limit</code>, <code>offset</code></td><td>500 people</td></tr>
            <tr><td><code>conversations</code></td><td><code>q</code>, <code>unread</code>, <code>limit</code>, <code>cursor</code></td><td>100</td></tr>
            <tr><td><code>messages</code></td><td><code>limit</code>, <code>before_seq</code></td><td>100</td></tr>
          </tbody>
        </table>
        <p>Without <code>limit</code>, you get only 10 contacts or templates, 20 campaigns or files, 50 chats or messages, and 100 people of a campaign.</p>
        <p>The fields for flows are in <a href="https://github.com/openping-in/OpenPing-SDK/blob/main/openapi.json" target="_blank" rel="noreferrer">openapi.json</a>. Most people make flows <D to="automation">in the app</D>.</p>
      </Section>
    </Doc>
  )
}
