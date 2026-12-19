import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/overview")({ ssr: true, head: () => docHead("overview"), component: Page })

function Page() {
  return (
    <Doc slug="overview">
      <InShort>
        <ul>
          <li>This is the first page you see after you sign in.</li>
          <li>It shows what was sent, what is next, and who waits for an answer.</li>
        </ul>
      </InShort>
      <Section title="What is on the page">
        <Shot name="ov-top" />
        <Shot name="ov-bottom" />
      </Section>
      <Section title="The bar at the top">
        <Shot name="ov-bar" />
        <p><strong>Search everything</strong>, on the left of the bar, jumps to any page, person or campaign.</p>
        <Callout kind="tip">In the Enterprise Edition you see only what your <D to="team">role</D> allows.</Callout>
      </Section>
    </Doc>
  )
}
