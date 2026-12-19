import { createFileRoute } from "@tanstack/react-router"

import { Doc, H, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/white-label")({ ssr: true, head: () => docHead("white-label"), component: Page })

function Page() {
  return (
    <Doc slug="white-label">
      <p>With your own brand, your clients sign in on your address, such as <code>chat.example.com</code>. They see your name and logo, not OpenPing.</p>

      <H>Set it up</H>
      <p>The person who runs the OpenPing install sets your brand. Send them:</p>
      <ul>
        <li>your product name</li>
        <li>a square logo, as PNG, JPEG or WebP, up to 512 KB</li>
        <li>your website and your support email</li>
        <li>the sender for emails to your clients</li>
        <li>the domain you want to use</li>
      </ul>
      <p>They give you one DNS record back, of the type CNAME.</p>
      <ol>
        <li>Sign in where you manage your domain.</li>
        <li>Add the CNAME record exactly as you got it. If your DNS provider has a proxy option, turn it off for this record.</li>
        <li>Tell them it is done, so they can check it.</li>
      </ol>

      <H>See your brand</H>
      <p>Open <strong>Clients</strong> and look for <strong>Your brand</strong>. A domain says <strong>Waiting for DNS</strong> until the record works, then <strong>Live</strong>.</p>
      <Shot name="reseller-brand" alt="The Your brand card shows your name, support email and domains." />

      <H>When the domain is live</H>
      <ul>
        <li>You and your clients sign in only on your domain. The old address says the email or password is wrong, even when they are right.</li>
        <li>Emails to your clients come from your sender. Without a sender, they get no emails.</li>
        <li>Give the new address to all your clients on the same day.</li>
      </ul>
    </Doc>
  )
}
