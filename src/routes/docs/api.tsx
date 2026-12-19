import { createFileRoute } from "@tanstack/react-router"

import { Doc, H, Note, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/api")({ ssr: true, head: () => docHead("api"), component: Page })

function Page() {
  return (
    <Doc slug="api">
      <H>1. Make a token</H>
      <ol>
        <li>Open <strong>Settings</strong> and click <strong>Personal access tokens</strong>.</li>
        <li>Type a name, so you know later what it is for.</li>
        <li>Choose when it expires: 30 days, 90 days, 1 year or never.</li>
        <li>Click <strong>Create token</strong> and copy it. OpenPing shows it only once.</li>
      </ol>
      <Shot name="settings-tokens" alt="Name the token and choose when it expires." />
      <Note>A token can do everything you can do, except change your password, devices or tokens. Keep it on your server, never in a web page or app. If it leaks, click <strong>Revoke</strong>.</Note>

      <H>2. Make a request</H>
      <p>Put your token in the <code>Authorization</code> header. Change the address to your own OpenPing address, and keep <code>/api</code> at the end.</p>
      <h3>List your contacts</h3>
      <pre><code>{`curl "https://your-openping-address/api/contacts?limit=10" \
  -H "Authorization: Bearer op_pat_..."`}</code></pre>
      <h3>Add a contact</h3>
      <pre><code>{`curl -X POST "https://your-openping-address/api/contacts" \
  -H "Authorization: Bearer op_pat_..." \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Priya",
    "phone": { "country_code": "91", "number": "1234000001" }
  }'`}</code></pre>

      <H>What you can call</H>
      <table>
        <thead><tr><th>Path</th><th>What it is for</th></tr></thead>
        <tbody>
          <tr><td><code>/contacts</code></td><td>List and add contacts, opt them out or in.</td></tr>
          <tr><td><code>/contacts/uploads</code></td><td>Import contact files.</td></tr>
          <tr><td><code>/templates</code></td><td>List, create, change, delete and sync templates.</td></tr>
          <tr><td><code>/broadcasts</code></td><td>Create campaigns, send a test, pause, resume, cancel, and get reports.</td></tr>
          <tr><td><code>/inbox</code></td><td>Read chats and reply.</td></tr>
          <tr><td><code>/flows</code></td><td>Manage automations.</td></tr>
        </tbody>
      </table>
      <p>In the API, a campaign is called a <strong>broadcast</strong>. Every path, with its fields, is in <a href="https://github.com/openping-in/OpenPing-SDK/blob/main/openapi.json" target="_blank" rel="noreferrer">openapi.json</a>. You can open that file in tools such as Postman.</p>

      <H>Ready-made libraries</H>
      <p>The <a href="https://github.com/openping-in/OpenPing-SDK" target="_blank" rel="noreferrer">OpenPing-SDK</a> project has libraries for Python, TypeScript, Go, PHP and Rust. They are not on PyPI or npm yet, so use them from GitHub. Each folder has an example.</p>
    </Doc>
  )
}
