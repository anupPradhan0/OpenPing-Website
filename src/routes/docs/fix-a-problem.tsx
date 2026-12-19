import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, InShort, Section } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/fix-a-problem")({ ssr: true, head: () => docHead("fix-a-problem"), component: Page })

function Page() {
  return (
    <Doc slug="fix-a-problem">
      <InShort>
        <ul>
          <li>Find your problem below. Each answer says what to click.</li>
          <li>Most problems come from three things: the Meta token, the webhook, or a template that is not approved.</li>
        </ul>
      </InShort>
      <Section title="I cannot send">
        <table>
          <thead><tr><th>Problem</th><th>What to do</th></tr></thead>
          <tbody>
            <tr><td><strong>The send button is grey</strong></td><td>Read the small text next to it. Usually the consent box is not ticked, or a blank is empty. See <D to="send-a-campaign">Send a campaign</D>.</td></tr>
            <tr><td><strong>My template is not in the list</strong></td><td>It must say Approved. Open <D to="templates">Templates</D> and click <strong>Sync with Meta</strong>.</td></tr>
            <tr><td><strong>The campaign says Waiting</strong></td><td>You reached your <D to="sending-limits">daily limit</D>. It goes on by itself.</td></tr>
            <tr><td><strong>The campaign stays on Queued</strong></td><td>If you run OpenPing yourself, the worker may be off. Run <code>docker compose up -d</code>. See <D to="self-host">Install it yourself</D>.</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="My messages do not arrive">
        <table>
          <thead><tr><th>Problem</th><th>What to do</th></tr></thead>
          <tbody>
            <tr><td><strong>Many people say Failed</strong></td><td>Open the <D to="campaign-report">report</D> and read the Note for each person.</td></tr>
            <tr><td><strong>“The number may not be on WhatsApp”</strong></td><td>Check the country code in your <D to="import-contacts">file</D>.</td></tr>
            <tr><td><strong>“Meta capped marketing messages”</strong></td><td>Wait 24 hours, then try those people again.</td></tr>
            <tr><td><strong>Delivered stays at zero</strong></td><td>Meta cannot reach your OpenPing. Check <D to="connect-whatsapp" hash="let-messages-come-in">Let messages come in</D>.</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="I do not get answers from people">
        <table>
          <thead><tr><th>Problem</th><th>What to do</th></tr></thead>
          <tbody>
            <tr><td><strong>The Inbox is empty</strong></td><td>Check that <code>messages</code> is on at Meta. See <D to="connect-whatsapp" hash="let-messages-come-in">Let messages come in</D>.</td></tr>
            <tr><td><strong>I cannot type an answer</strong></td><td>The last message is older than 24 hours. Send a <D to="inbox" hash="when-the-24-hours-are-over">template</D>.</td></tr>
            <tr><td><strong>The message box is missing</strong></td><td>Replies are turned off. See <D to="inbox" hash="if-you-cannot-answer">If you cannot answer</D>.</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="My flow does not answer">
        <table>
          <thead><tr><th>Problem</th><th>What to do</th></tr></thead>
          <tbody>
            <tr><td><strong>It says Off</strong></td><td>Open it, click <strong>Save</strong>, and turn on <strong>Live</strong>.</td></tr>
            <tr><td><strong>It says “to fix”</strong></td><td>A message is empty or a block is not connected.</td></tr>
            <tr><td><strong>It is Live but quiet</strong></td><td>Check the word. Use <strong>Contains</strong>. See <D to="automation-triggers">What starts a flow</D>.</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="I cannot see a page or a button">
        <ul>
          <li>It may be in the Enterprise Edition only. See <D to="editions">Compare editions</D>.</li>
          <li>Your role may not allow it. Ask an admin to change your <D to="team">role</D>.</li>
        </ul>
      </Section>
      <Section title="I still need help">
        <p>Collect these before you ask, so you get an answer the first time:</p>
        <ul>
          <li>What you clicked, and what you expected.</li>
          <li>The exact words on the screen, or a screenshot.</li>
          <li>The time it happened.</li>
        </ul>
        <p>If someone runs OpenPing for you, send it to them. If you run the open-source edition, <a href="https://github.com/openping-in/OpenPing/issues" target="_blank" rel="noreferrer">open an issue on GitHub</a>. Hide phone numbers and tokens first.</p>
      </Section>
    </Doc>
  )
}
