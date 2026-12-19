import { createFileRoute } from "@tanstack/react-router"

import { Callout, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/api")({ ssr: true, head: () => docHead("api"), component: Page })

function Page() {
  return (
    <Doc slug="api">
      <InShort>
        <ul>
          <li>This page is for developers. You do not need it to use OpenPing.</li>
          <li>Make a token, put it in a header, and call the API.</li>
          <li>Keep the token secret. It can do everything you can do.</li>
        </ul>
      </InShort>
      <Section title="Make a token">
        <Steps>
          <Step title="Open Settings and click Personal access tokens">
            <Shot name="tok-open" />
          </Step>
          <Step title="Fill in the form">
            <Shot name="tok-form" />
          </Step>
          <Step title="Copy the token">
            <p>OpenPing shows it only once.</p>
          </Step>
        </Steps>
        <Callout kind="warn">Keep it on your server, never in a web page or an app. If someone else sees it, click <strong>Revoke</strong>.</Callout>
      </Section>
      <Section title="Make a request">
        <p>Use your own OpenPing address, and keep <code>/api</code> in it.</p>
        <h3>List your contacts</h3>
        <pre><code>{`curl "https://your-openping-address/api/contacts?limit=10" \\
  -H "Authorization: Bearer op_pat_..."`}</code></pre>
        <h3>Add a contact</h3>
        <pre><code>{`curl -X POST "https://your-openping-address/api/contacts" \\
  -H "Authorization: Bearer op_pat_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Priya",
    "phone": { "country_code": "91", "number": "1234000001" }
  }'`}</code></pre>
      </Section>
      <Section title="What you can call">
        <table>
          <thead><tr><th>Path</th><th>What it is for</th></tr></thead>
          <tbody>
            <tr><td><code>/contacts</code></td><td>List and add contacts, opt them out or in</td></tr>
            <tr><td><code>/contacts/uploads</code></td><td>Import contact files</td></tr>
            <tr><td><code>/templates</code></td><td>List, create, change, delete and sync templates</td></tr>
            <tr><td><code>/broadcasts</code></td><td>Create campaigns, test, pause, resume, cancel, and get reports</td></tr>
            <tr><td><code>/inbox</code></td><td>Read chats and answer</td></tr>
            <tr><td><code>/flows</code></td><td>Manage automations</td></tr>
          </tbody>
        </table>
        <p>The API calls a campaign a <strong>broadcast</strong>. Every path and field is in <a href="https://github.com/openping-in/OpenPing-SDK/blob/main/openapi.json" target="_blank" rel="noreferrer">openapi.json</a>. You can open it in Postman.</p>
      </Section>
      <Section title="Ready-made libraries">
        <p>There are libraries for Python, TypeScript, Go, PHP and Rust in <a href="https://github.com/openping-in/OpenPing-SDK" target="_blank" rel="noreferrer">OpenPing-SDK</a>. They are not on PyPI or npm yet, so use them from GitHub.</p>
      </Section>
    </Doc>
  )
}
