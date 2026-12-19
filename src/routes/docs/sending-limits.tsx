import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/sending-limits")({ ssr: true, head: () => docHead("sending-limits"), component: Page })

function Page() {
  return (
    <Doc slug="sending-limits">
      <H>The daily limit</H>
      <p>Meta sets how many people your number can start a chat with in 24 hours. New numbers start at 250. The limit goes up when you verify your business with Meta and people react well to your messages.</p>
      <p>The 24 hours are rolling. Room comes back a day after each message, not at midnight. You can see what is used on the <D to="overview">Overview</D> page, under <strong>Daily limit (24h)</strong>.</p>

      <H>When a campaign is too big for today</H>
      <p>OpenPing asks you to choose before it sends:</p>
      <ul>
        <li><strong>Wait until everyone fits.</strong> The campaign waits, checks for room every hour, and sends by itself.</li>
        <li><strong>Send to the first people and skip the rest.</strong> It sends to as many as fit today. The others do not get the message.</li>
      </ul>
      <p>If the list is bigger than your whole daily limit, waiting cannot work. Split the list into smaller files.</p>

      <H>Why a message fails</H>
      <table>
        <thead><tr><th>Reason</th><th>What to do</th></tr></thead>
        <tbody>
          <tr><td>Meta capped marketing messages to this person</td><td>The person got many marketing messages lately, from all businesses. Try again after 24 hours.</td></tr>
          <tr><td>The number may not be on WhatsApp</td><td>Check the number and its country code.</td></tr>
          <tr><td>The person stopped marketing messages</td><td>Do not try again. They chose this in WhatsApp.</td></tr>
          <tr><td>Opted out</td><td>The person replied STOP, or someone on your team opted them out.</td></tr>
        </tbody>
      </table>

      <H>Keep your number healthy</H>
      <ul>
        <li>Message only people who agreed.</li>
        <li>Say how to stop, for example “Reply STOP to opt out”.</li>
        <li>Send fewer, more useful messages. Blocks and reports lower your quality, and Meta can then lower your limit.</li>
      </ul>
    </Doc>
  )
}
