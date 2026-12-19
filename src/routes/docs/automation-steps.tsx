import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, InShort, Section, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/automation-steps")({ ssr: true, head: () => docHead("automation-steps"), component: Page })

function Page() {
  return (
    <Doc slug="automation-steps">
      <InShort>
        <ul>
          <li>Blocks that <strong>send</strong> or <strong>ask</strong> work only within 24 hours of the person’s last message.</li>
          <li><strong>Template</strong> blocks work at any time.</li>
          <li>Not sure which one? Start with <strong>Text</strong> and <strong>Reply buttons</strong>.</li>
        </ul>
      </InShort>
      <Section title="Where to find them">
        <Shot name="steps-panel" />
      </Section>
      <Section title="Send something">
        <table>
          <thead><tr><th>Block</th><th>What it sends</th></tr></thead>
          <tbody>
            <tr><td><strong>Text</strong></td><td>A message, with bold text and links</td></tr>
            <tr><td><strong>Image</strong></td><td>A JPEG or PNG, up to 5 MB</td></tr>
            <tr><td><strong>Video</strong></td><td>An MP4 or 3GP, up to 16 MB</td></tr>
            <tr><td><strong>Audio</strong></td><td>A sound or voice message, up to 16 MB</td></tr>
            <tr><td><strong>Document</strong></td><td>A PDF, Office or text file, up to 100 MB</td></tr>
            <tr><td><strong>Sticker</strong></td><td>A WhatsApp sticker</td></tr>
            <tr><td><strong>Location</strong></td><td>A pin on the map</td></tr>
            <tr><td><strong>Contact card</strong></td><td>A person to save in the phone</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="Ask something">
        <table>
          <thead><tr><th>Block</th><th>What the person sees</th></tr></thead>
          <tbody>
            <tr><td><strong>Ask a question</strong></td><td>Your question. They type the answer</td></tr>
            <tr><td><strong>Reply buttons</strong></td><td>Up to 3 buttons</td></tr>
            <tr><td><strong>Menu list</strong></td><td>A menu with up to 10 choices</td></tr>
            <tr><td><strong>Link button</strong></td><td>A button that opens a web page</td></tr>
            <tr><td><strong>Ask for location</strong></td><td>A button to share where they are</td></tr>
            <tr><td><strong>WhatsApp Flow</strong></td><td>A form that you made in your Meta account</td></tr>
            <tr><td><strong>Media carousel</strong></td><td>2 to 10 cards with pictures or videos</td></tr>
            <tr><td><strong>Single product, Product list, Catalog, Product carousel</strong></td><td>Products from your WhatsApp catalog</td></tr>
            <tr><td><strong>Ask for address</strong></td><td>A form for a delivery address. Only in India</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="Send a template">
        <p>Each of these needs an <D to="create-a-template">approved template</D> of the same kind.</p>
        <table>
          <thead><tr><th>Block</th><th>What it sends</th></tr></thead>
          <tbody>
            <tr><td><strong>Standard template</strong></td><td>A normal template</td></tr>
            <tr><td><strong>Media card carousel</strong></td><td>A template with 2 to 10 cards</td></tr>
            <tr><td><strong>Limited-time offer</strong></td><td>An offer with a countdown</td></tr>
            <tr><td><strong>Coupon code</strong></td><td>A code to copy with one tap</td></tr>
            <tr><td><strong>Catalog &amp; products</strong></td><td>Your catalog or some products</td></tr>
            <tr><td><strong>Call permission request</strong></td><td>Asks if you may call</td></tr>
            <tr><td><strong>One-time password</strong></td><td>A login code</td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="Add to CRM" ee>
        <p>Puts the person on a <D to="pipelines">pipeline</D>. Someone who is already there stays where they are.</p>
      </Section>
    </Doc>
  )
}
