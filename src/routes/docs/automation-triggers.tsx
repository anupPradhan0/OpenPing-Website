import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/automation-triggers")({ ssr: true, head: () => docHead("automation-triggers"), component: Page })

function Page() {
  return (
    <Doc slug="automation-triggers">
      <p>Each flow has one start. If you pick another one, it takes the place of the first.</p>

      <H>Keyword message</H>
      <p>The flow runs when someone’s message has one of your words.</p>
      <Shot name="automation-trigger" alt="The settings of a keyword start." />
      <table>
        <thead><tr><th>Match</th><th>The flow runs when the message</th></tr></thead>
        <tbody>
          <tr><td><strong>Contains</strong></td><td>Has the word anywhere. Start with this one.</td></tr>
          <tr><td><strong>Exact</strong></td><td>Is the word and nothing else.</td></tr>
          <tr><td><strong>Starts</strong></td><td>Begins with the word.</td></tr>
          <tr><td><strong>Regex</strong></td><td>Fits a pattern. This is for people who know regular expressions.</td></tr>
        </tbody>
      </table>
      <ul>
        <li><strong>Whole words only:</strong> “price” does not match “priceless”.</li>
        <li><strong>Ignore case and accents:</strong> “Price” and “PRICE” are the same.</li>
        <li><strong>Ignore extra spaces and emoji:</strong> “ price 💰 ” still matches.</li>
        <li><strong>Look for keywords in:</strong> normal text, button taps, list choices and the text under photos.</li>
      </ul>
      <p>You cannot use STOP or UNSUBSCRIBE as a keyword. They always <D to="opt-outs">opt the person out</D>.</p>

      <H ee>Reply to a campaign</H>
      <p>The flow runs on the first message someone sends after one of your campaigns reached them. Any words count. See <D to="campaign-replies">Turn campaign replies into leads</D>.</p>
    </Doc>
  )
}
