import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/first-campaign")({ ssr: true, head: () => docHead("first-campaign"), component: Page })

function Page() {
  return (
    <Doc slug="first-campaign">
      <InShort>
        <ul>
          <li>This is the whole way, from nothing to your first campaign.</li>
          <li>Do the steps in this order. Each one links to a guide with pictures.</li>
          <li>The longest part is the first one, because you need to get things from Meta.</li>
        </ul>
      </InShort>
      <Section title="The whole way">
        <Steps>
          <Step title="Connect your WhatsApp number">
            <p>You do this once. You need your Meta account.</p>
            <p><D to="connect-whatsapp">Show me how to connect</D></p>
          </Step>
          <Step title="Put in your contacts">
            <p>Use an Excel file with a name and a phone number for each person.</p>
            <p><D to="import-contacts">Show me how to import</D></p>
          </Step>
          <Step title="Write a message and get it approved">
            <p>Meta checks every message you want to send to many people. It usually takes some minutes.</p>
            <p><D to="create-a-template">Show me how to write a template</D></p>
          </Step>
          <Step title="Send a test to yourself">
            <p>Start a campaign and send the message only to your own phone first.</p>
          </Step>
          <Step title="Send the campaign">
            <p>Choose your people, check the number, and send.</p>
            <p><D to="send-a-campaign">Show me how to send</D></p>
          </Step>
          <Step title="See who read it">
            <p><D to="campaign-report">Show me how to read the report</D></p>
          </Step>
          <Step title="Answer the people who reply">
            <p><D to="inbox">Show me the Inbox</D></p>
          </Step>
        </Steps>
        <Callout kind="tip">Start small. Send your first campaign to ten people you know. When it looks right, send it to everyone.</Callout>
      </Section>
    </Doc>
  )
}
