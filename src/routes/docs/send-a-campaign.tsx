import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H, Note, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/send-a-campaign")({ ssr: true, head: () => docHead("send-a-campaign"), component: Page })

function Page() {
  return (
    <Doc slug="send-a-campaign">
      <H>Before you start</H>
      <ul>
        <li>Your <D to="connect-whatsapp">WhatsApp number is connected</D>.</li>
        <li>You have at least one <D to="create-a-template">approved template</D>.</li>
        <li>You have a contact file, or <D to="contacts">contacts</D> in OpenPing.</li>
      </ul>

      <H>1. Choose who gets it</H>
      <ol>
        <li>Open <strong>Campaigns</strong> and click <strong>New campaign</strong>.</li>
        <li>Type a <strong>Campaign Name</strong>. Only you see it.</li>
        <li>Under <strong>Send to</strong>, open <strong>Choose contact files</strong> and tick one or more files. For a new list, click <strong>Upload a new file</strong> and choose a CSV or Excel file.</li>
        <li>For a new file, match its columns to <strong>Name</strong> and <strong>Phone number</strong>, then click <strong>Upload contacts</strong>.</li>
        <li>Check the number of contacts, then click <strong>Continue to message</strong>.</li>
      </ol>
      <Shot name="campaign-step1" alt="Step 1: the campaign name, the contact file, and how many people will get the message." />
      <p>Each number gets one message, even if it is in two files.</p>
      <Note>You can also start from your contacts. Tick people on the contacts page, then click <strong>Send campaign to</strong>.</Note>

      <H>How the contact file must look</H>
      <p>The first row holds the column names. Each row after it is one person. Only a name and a phone number are required.</p>
      <Shot name="campaign-sample-excel" alt="Click Sample Excel on the Campaigns page to see the layout and download an example." />
      <p>Extra columns, such as <code>coupon</code> or <code>city</code>, can fill the blanks in your message. More about files: <D to="import-contacts">Import contacts</D>.</p>

      <H>2. Choose the message</H>
      <ol>
        <li>Open <strong>Template</strong> and pick an approved template.</li>
        <li>If the template has an image, video or file at the top, upload it.</li>
        <li>Under <strong>Fill in the blanks</strong>, choose what goes in each blank: a contact’s detail, a column from your file, or the same text for everyone.</li>
        <li>For a marketing template, tick the box that says these contacts agreed to get marketing messages. You cannot send without it.</li>
        <li>Check the <strong>Preview</strong> on the right.</li>
      </ol>
      <Shot name="campaign-step2" alt="Step 2: the template, what fills each blank, and the consent box. The preview changes as you type." />
      <p><strong>Try again tomorrow for delayed messages?</strong> WhatsApp sometimes holds back marketing messages from people who got many lately. Turn this on to try those people once more the next day.</p>

      <H>3. Test it</H>
      <ol>
        <li>Open <strong>Send a test first</strong>.</li>
        <li>Type a phone number, or search for a contact.</li>
        <li>Click <strong>Send test</strong> and look at the message on that phone.</li>
      </ol>
      <p>A test is a real WhatsApp message, so it counts as one message on Meta.</p>

      <H>4. Send now or schedule</H>
      <ul>
        <li><strong>Send now:</strong> click <strong>Send to … contacts</strong>, check the summary, then confirm.</li>
        <li><strong>Send later:</strong> click <strong>Schedule for later</strong>, choose a day and time, then click <strong>Schedule for … contacts</strong>. The time is your local time. You can cancel until it starts.</li>
      </ul>
      <Shot name="campaign-schedule" alt="Pick a day and a time. Send now instead takes you back to sending straight away." />
      <p>If the list is bigger than what is left of your daily limit, OpenPing asks what to do. See <D to="sending-limits">Sending limits</D>.</p>
      <p>After sending, open the <D to="campaign-report">campaign report</D> to follow it.</p>
    </Doc>
  )
}
