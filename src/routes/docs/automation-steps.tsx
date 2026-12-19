import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H, Note } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/automation-steps")({ ssr: true, head: () => docHead("automation-steps"), component: Page })

function Page() {
  return (
    <Doc slug="automation-steps">
      <p>Find these in the <strong>Steps</strong> list on the left of the editor. The search box finds a step by name.</p>
      <Note>Steps that send a message or ask a question work only within 24 hours of the person’s last message. Template steps work at any time. A flow that starts with a person’s message is always inside the 24 hours at first.</Note>

      <H>Send a message</H>
      <table>
        <thead><tr><th>Step</th><th>What it sends</th></tr></thead>
        <tbody>
          <tr><td>Text</td><td>Up to 4,096 characters, with bold, lists and links.</td></tr>
          <tr><td>Image</td><td>JPEG or PNG, up to 5 MB.</td></tr>
          <tr><td>Video</td><td>MP4 or 3GP, up to 16 MB.</td></tr>
          <tr><td>Audio</td><td>An audio file or voice message, up to 16 MB.</td></tr>
          <tr><td>Document</td><td>PDF, Office or text file, up to 100 MB.</td></tr>
          <tr><td>Sticker</td><td>A WhatsApp sticker.</td></tr>
          <tr><td>Location</td><td>A map pin with a name and address.</td></tr>
          <tr><td>Contact card</td><td>One or more people to save in the phone.</td></tr>
        </tbody>
      </table>

      <H>Ask a question</H>
      <table>
        <thead><tr><th>Step</th><th>What the person sees</th></tr></thead>
        <tbody>
          <tr><td>Ask a question</td><td>Your question. They type the answer.</td></tr>
          <tr><td>Reply buttons</td><td>Up to 3 buttons to tap.</td></tr>
          <tr><td>Menu list</td><td>A menu with up to 10 choices.</td></tr>
          <tr><td>Link button</td><td>One button that opens a web page.</td></tr>
          <tr><td>Ask for location</td><td>A button to share where they are.</td></tr>
          <tr><td>WhatsApp Flow</td><td>A form inside WhatsApp, made in your Meta account.</td></tr>
          <tr><td>Media carousel</td><td>2 to 10 cards with an image or video.</td></tr>
          <tr><td>Single product, Product list, Catalog, Product carousel</td><td>Products from your WhatsApp catalog.</td></tr>
          <tr><td>Ask for address</td><td>A delivery address form. Only for India.</td></tr>
        </tbody>
      </table>

      <H>Approved templates</H>
      <table>
        <thead><tr><th>Step</th><th>What it sends</th></tr></thead>
        <tbody>
          <tr><td>Standard template</td><td>A normal template, with its image and buttons.</td></tr>
          <tr><td>Media card carousel</td><td>A template with 2 to 10 cards.</td></tr>
          <tr><td>Limited-time offer</td><td>An offer with a countdown.</td></tr>
          <tr><td>Coupon code</td><td>A code the person copies with one tap.</td></tr>
          <tr><td>Catalog &amp; products</td><td>Your catalog or some products.</td></tr>
          <tr><td>Call permission request</td><td>Asks if your team may call.</td></tr>
          <tr><td>One-time password</td><td>A login or verification code.</td></tr>
        </tbody>
      </table>
      <p>Each one needs an approved <D to="create-a-template">template</D> of that kind.</p>

      <H ee>Add to CRM</H>
      <p>Puts the person on a <D to="pipelines">pipeline</D>, in the stage you choose. Someone who is already there stays in their stage.</p>
    </Doc>
  )
}
