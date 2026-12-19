import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H, Note, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/create-a-template")({ ssr: true, head: () => docHead("create-a-template"), component: Page })

function Page() {
  return (
    <Doc slug="create-a-template">
      <H>1. Choose a type</H>
      <p>Open <strong>Templates</strong> and click <strong>New template</strong>. Most messages are <strong>Standard</strong>.</p>
      <Shot name="templates-start" alt="Pick a type, then give the template a name and a category." />
      <table>
        <thead><tr><th>Type</th><th>What it is</th></tr></thead>
        <tbody>
          <tr><td>Standard</td><td>Text, with an image, file or buttons if you want.</td></tr>
          <tr><td>One-time code</td><td>Login and verification codes.</td></tr>
          <tr><td>Carousel</td><td>2 to 10 cards that people swipe.</td></tr>
          <tr><td>Limited-time offer</td><td>A deal with a countdown.</td></tr>
          <tr><td>Catalog, Several products, One product</td><td>Products from your WhatsApp shop.</td></tr>
          <tr><td>Call permission</td><td>Asks the person if you may call them.</td></tr>
        </tbody>
      </table>
      <Note>Campaigns send <strong>Standard</strong> templates. Use the other types in <D to="automation">automation</D>.</Note>

      <H>2. Name it</H>
      <ol>
        <li>Type a name with small letters, numbers and underscores, such as <code>weekend_tasting</code>. Only your team sees it, and you cannot change it later.</li>
        <li>Choose the <D to="templates">category</D>.</li>
        <li>The language is English. Open <strong>More options</strong> to change it.</li>
      </ol>

      <H>3. Write the message</H>
      <Shot name="templates-write" alt="The message, an example for each detail, and the optional parts." />
      <ol>
        <li>Write the <strong>Message</strong>. Put stars around words to make them *bold*.</li>
        <li>Click <strong>+ Add a personal detail</strong> where the text changes for each person, such as a name. It appears as <code>{"{{1}}"}</code>.</li>
        <li>Give an example for each detail. Meta needs it to approve the message.</li>
        <li>If you want, add an image or title on top, buttons, and a footer.</li>
      </ol>
      <p>The buttons you can add:</p>
      <ul>
        <li><strong>Quick reply:</strong> the person taps to answer, for example “Tell me more”.</li>
        <li><strong>Website:</strong> opens a link.</li>
        <li><strong>Phone call:</strong> calls your number.</li>
        <li><strong>Copy code:</strong> copies an offer code.</li>
        <li><strong>WhatsApp Flow:</strong> opens a form inside WhatsApp.</li>
      </ul>

      <H>4. Send it to Meta</H>
      <ol>
        <li>Read the list above <strong>Create template</strong>. It says what is missing.</li>
        <li>Click <strong>Create template</strong>.</li>
        <li>Wait for <strong>Approved</strong>. This usually takes minutes, but it can take longer.</li>
      </ol>

      <H>How to get approved</H>
      <ul>
        <li>Do not start or end the message with a personal detail. Put words around it.</li>
        <li>Write clearly who you are and why you write.</li>
        <li>Do not ask for passwords, card numbers or other secrets.</li>
        <li>Give real-looking examples, such as “Priya”, not “test”.</li>
      </ul>
    </Doc>
  )
}
