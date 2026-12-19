import { createFileRoute } from "@tanstack/react-router"

import { Callout, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/white-label")({ ssr: true, head: () => docHead("white-label"), component: Page })

function Page() {
  return (
    <Doc slug="white-label">
      <InShort>
        <ul>
          <li>Your clients see <strong>your name and your logo</strong>, not OpenPing.</li>
          <li>They sign in on your own address, such as chat.example.com.</li>
          <li>The person who runs your OpenPing sets it up. You send them the details.</li>
        </ul>
      </InShort>
      <Section title="Set it up">
        <Steps>
          <Step title="Send these details to the person who runs your OpenPing">
            <ul>
              <li>The name of your product.</li>
              <li>A square logo: PNG, JPEG or WebP, up to 512 KB.</li>
              <li>Your website and your support email.</li>
              <li>The name and email that clients see as the sender.</li>
              <li>The address you want, such as chat.example.com.</li>
            </ul>
          </Step>
          <Step title="Add one DNS record">
            <p>They give you a record of the type <strong>CNAME</strong>. Sign in where you bought your domain, and add it exactly as you got it. If there is a switch called proxy, turn it off.</p>
          </Step>
          <Step title="Tell them it is done">
            <p>They check it and turn it on.</p>
          </Step>
          <Step title="Look for Live">
            <p>Open <strong>Clients</strong> and scroll to <strong>Your brand</strong>.</p>
            <Shot name="brand" />
          </Step>
        </Steps>
      </Section>
      <Section title="On the day it goes live">
        <Callout kind="warn">You and your clients must now sign in on the new address. On the old one, even the right password is refused.</Callout>
        <ul>
          <li>Send the new address to all your clients on the same day.</li>
          <li>Emails to your clients come from your sender. Without a sender, they get no emails.</li>
        </ul>
      </Section>
    </Doc>
  )
}
