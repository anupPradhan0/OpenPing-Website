import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/send-a-campaign")({ ssr: true, head: () => docHead("send-a-campaign"), component: Page })

function Page() {
  return (
    <Doc slug="send-a-campaign">
      <InShort>
        <ul>
          <li>Choose the people, choose the message, test it, then send.</li>
          <li>Before you start you need a <D to="connect-whatsapp">connected WhatsApp number</D>, one <D to="create-a-template">approved template</D>, and a contact file or some <D to="contacts">contacts</D>.</li>
          <li>Nothing is sent until the last step, so you can try everything safely.</li>
        </ul>
      </InShort>
      <Section title="Choose the people">
        <Steps>
          <Step title="Open Campaigns">
            <p>In the menu on the left, click the megaphone.</p>
            <Shot name="open-campaigns" />
          </Step>
          <Step title="Click New campaign">
            <Shot name="click-new-campaign" />
          </Step>
          <Step title="Type a name">
            <p>Any name that helps you find it later, such as “New year offer”. The people who get the message never see it.</p>
            <Shot name="camp-name" />
          </Step>
          <Step title="Choose your contact file">
            <p>Click <strong>Choose contact files</strong> and tick your file. If your file is not in the list, click <strong>Upload a new file</strong>.</p>
            <Shot name="camp-files" />
            <p>For a new file, OpenPing asks which column is the <strong>Name</strong> and which is the <strong>Phone number</strong>. Choose them, then click <strong>Upload contacts</strong>.</p>
          </Step>
          <Step title="Check the number of people">
            <p>Each number gets one message, even if it is in your file twice.</p>
            <Shot name="camp-count" />
          </Step>
        </Steps>
        <Callout kind="tip">Not sure how the file must look? Click <strong>Sample Excel</strong> on the Campaigns page and download the example. More in <D to="import-contacts">Import contacts</D>.</Callout>
      </Section>
      <Section title="Choose the message">
        <Steps>
          <Step title="Pick a template">
            <p>Open the <strong>Template</strong> list and click the message you want. Only messages approved by Meta can be sent.</p>
            <Shot name="camp-template" />
          </Step>
          <Step title="Fill in the blanks">
            <p>Many messages have blanks, such as the person’s name. Say what goes in each one.</p>
            <Shot name="camp-blanks" />
            <p>You can also choose a column from your file, such as a coupon code.</p>
          </Step>
          <Step title="Look at the preview">
            <p>On the right you see the message as it arrives on the phone.</p>
            <Shot name="camp-preview" />
          </Step>
          <Step title="Tick the consent box">
            <p>For marketing messages, you must confirm that these people agreed. Without the tick, the send button does not work.</p>
            <Shot name="camp-consent" />
          </Step>
        </Steps>
      </Section>
      <Section title="Test it first">
        <Steps>
          <Step title="Open Send a test first">
            <Shot name="camp-test" />
          </Step>
          <Step title="Type your own number">
            <p>Click <strong>Send test</strong> and look at your phone. A test is a real message, so it counts as one message at Meta.</p>
          </Step>
        </Steps>
      </Section>
      <Section title="Send it">
        <Steps>
          <Step title="Choose now or later">
            <p>To send now, click the orange <strong>Send to … contacts</strong> button.</p>
            <p>To send later, click <strong>Schedule for later</strong> and choose a day and a time.</p>
            <Shot name="camp-schedule" />
          </Step>
          <Step title="Confirm">
            <p>OpenPing shows a short summary. Read it, then click <strong>Send now</strong> or <strong>Schedule</strong>.</p>
          </Step>
        </Steps>
        <Callout kind="done">your campaign is in the list on the Campaigns page. Open it to watch the messages go out. See <D to="campaign-report">Read the report</D>.</Callout>
      </Section>
      <Section title="If something stops you">
        <table>
          <thead><tr><th>What you see</th><th>What to do</th></tr></thead>
          <tbody>
            <tr><td><strong>The send button is grey</strong></td><td>Read the small text next to it. It says what is missing.</td></tr>
            <tr><td><strong>Your template is not in the list</strong></td><td>Meta has not approved it yet. Check <D to="templates">Templates</D>.</td></tr>
            <tr><td><strong>A template says “Can’t be sent”</strong></td><td>It is a special type. Campaigns send Standard templates.</td></tr>
            <tr><td><strong>Your list is bigger than your daily limit</strong></td><td>Choose to wait, or send to the first people only. See <D to="sending-limits">Sending limits</D>.</td></tr>
            <tr><td><strong>You sent the wrong thing</strong></td><td>Open the campaign and click <strong>Pause</strong>. Messages already sent cannot be taken back.</td></tr>
          </tbody>
        </table>
      </Section>
    </Doc>
  )
}
