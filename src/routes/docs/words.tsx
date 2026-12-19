import { createFileRoute } from "@tanstack/react-router"

import { Doc, InShort, Section } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/words")({ ssr: true, head: () => docHead("words"), component: Page })

function Page() {
  return (
    <Doc slug="words">
      <InShort>
        <ul>
          <li>Short meanings of the words you see in OpenPing and at Meta.</li>
        </ul>
      </InShort>
      <Section title="Words in OpenPing">
        <table>
          <thead><tr><th>Word</th><th>Meaning</th></tr></thead>
          <tbody>
            <tr><td><strong>Campaign</strong></td><td>One message sent to many people</td></tr>
            <tr><td><strong>Template</strong></td><td>A message that Meta has approved</td></tr>
            <tr><td><strong>Contact</strong></td><td>A person you can message</td></tr>
            <tr><td><strong>Opt out</strong></td><td>The person does not want your campaigns</td></tr>
            <tr><td><strong>Blank, or personal detail</strong></td><td>A place in the message that is different for each person, such as the name. It looks like <code>{"{{1}}"}</code></td></tr>
            <tr><td><strong>Flow</strong></td><td>Steps that answer people by themselves</td></tr>
            <tr><td><strong>Keyword</strong></td><td>The word that starts a flow</td></tr>
            <tr><td><strong>Reply window</strong></td><td>The 24 hours after a customer’s last message. In this time you can write freely</td></tr>
            <tr><td><strong>Pipeline</strong></td><td>A board that shows how far you are with each customer</td></tr>
            <tr><td><strong>Stage</strong></td><td>One column on that board</td></tr>
            <tr><td><strong>Role</strong></td><td>What a team member may see and do</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="Words at Meta">
        <table>
          <thead><tr><th>Word</th><th>Meaning</th></tr></thead>
          <tbody>
            <tr><td><strong>Meta</strong></td><td>The company that owns WhatsApp</td></tr>
            <tr><td><strong>Cloud API</strong></td><td>The official way for a program to send WhatsApp messages</td></tr>
            <tr><td><strong>WhatsApp Business Account ID</strong></td><td>The number of your account at Meta. Also called WABA ID</td></tr>
            <tr><td><strong>Phone number ID</strong></td><td>Meta’s own number for your phone number. It is not the phone number</td></tr>
            <tr><td><strong>Access token</strong></td><td>A long password that lets OpenPing use your WhatsApp</td></tr>
            <tr><td><strong>App secret</strong></td><td>A second password. It proves that messages really come from Meta</td></tr>
            <tr><td><strong>Webhook</strong></td><td>The address where Meta sends news, such as “a customer wrote” or “message delivered”</td></tr>
            <tr><td><strong>System user</strong></td><td>A user at Meta for a program, not for a person</td></tr>
            <tr><td><strong>Daily limit</strong></td><td>How many people you can message in 24 hours</td></tr>
            <tr><td><strong>Quality</strong></td><td>How people react to your messages: High, Medium or Low</td></tr>
          </tbody>
        </table>
      </Section>
    </Doc>
  )
}
