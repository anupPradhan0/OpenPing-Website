import { createFileRoute } from "@tanstack/react-router"

import { Callout, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/settings")({ ssr: true, head: () => docHead("settings"), component: Page })

function Page() {
  return (
    <Doc slug="settings">
      <InShort>
        <ul>
          <li>Change your name, password and business details here.</li>
          <li>See if your WhatsApp number works.</li>
          <li>Log out a lost phone or computer.</li>
        </ul>
      </InShort>
      <Section title="What is on the page">
        <Shot name="set-page" />
        <Callout kind="warn">A new password also stops all your API tokens.</Callout>
      </Section>
      <Section title="Open Settings">
        <Steps>
          <Step title="Click the wheel at the bottom of the menu">
            <Shot name="open-settings" />
          </Step>
        </Steps>
      </Section>
      <Section title="If you lost your phone or computer">
        <Steps>
          <Step title="Click Manage next to Signed in on">
            <Shot name="dev-manage" />
          </Step>
          <Step title="Click Log out everywhere else" />
          <Step title="Change your password" />
        </Steps>
      </Section>
    </Doc>
  )
}
