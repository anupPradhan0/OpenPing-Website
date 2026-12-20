import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/api")({ ssr: true, head: () => docHead("api"), component: Page })

function Page() {
  return (
    <Doc slug="api">
      <InShort>
        <ul>
          <li>This page is for developers. You do not need it to use OpenPing.</li>
          <li>Make a token, save it with your OpenPing address, and call OpenPing from your server.</li>
          <li>There are SDKs for Python, TypeScript, Go, PHP and Rust.</li>
        </ul>
      </InShort>
      <Section title="Make a token">
        <p>First <D to="connect-whatsapp">connect WhatsApp</D>. Then make the token:</p>
        <Steps>
          <Step title="Open Settings and click Personal access tokens">
            <Shot name="tok-open" />
          </Step>
          <Step title="Fill in the form">
            <Shot name="tok-form" />
          </Step>
          <Step title="Copy the token">
            <p>It starts with <code>op_pat_</code>. OpenPing shows it only once.</p>
          </Step>
        </Steps>
        <Callout kind="warn">The token can do almost everything you can do, also send messages and disconnect your number. Keep it on your server, never in a web page or a phone app. If someone else sees it, click <strong>Revoke</strong>.</Callout>
        <ul>
          <li>A token cannot change your password, your profile or other tokens.</li>
          <li>When you change your password, all your tokens stop.</li>
          <li>When a token expires, calls get the error 401. Make a new one before that day.</li>
          <li>In the Enterprise Edition, the token has the same <D to="team">permissions</D> as the person who made it. Super admins cannot use tokens.</li>
        </ul>
      </Section>
      <Section title="Your address">
        <p>It is the address where you open OpenPing, with <code>/api</code> after it.</p>
        <table>
          <thead><tr><th>You open OpenPing at</th><th>Your address</th></tr></thead>
          <tbody>
            <tr><td><code>app.openping.in</code></td><td><code>https://app.openping.in/api</code></td></tr>
            <tr><td>Your reseller’s or your own domain</td><td><code>https://that-domain/api</code></td></tr>
            <tr><td><D to="self-host">Your own computer</D></td><td><code>http://localhost:8000</code>, without <code>/api</code></td></tr>
          </tbody>
        </table>
      </Section>
      <Section title="What to save">
        <p>Your app needs only these two values. Save them in a <code>.env</code> file, or in the secret settings of your host.</p>
        <pre><code>{`OPENPING_URL=https://app.openping.in/api
OPENPING_TOKEN=op_pat_your_token`}</code></pre>
        <ul>
          <li>Add <code>.env</code> to <code>.gitignore</code>, so it never goes to GitHub.</li>
          <li>You do not need a Meta token, a phone number ID or an app secret. OpenPing has them.</li>
          <li>The SDKs do not read these names by themselves. The examples show how to pass them in.</li>
        </ul>
      </Section>
      <Section title="Test the token">
        <p>You need no SDK for this. In a terminal:</p>
        <pre><code>{`set -a; . ./.env; set +a

curl "$OPENPING_URL/auth/me" \\
  -H "Authorization: Bearer $OPENPING_TOKEN"`}</code></pre>
        <Callout kind="done">You see your own name and email. If you see <code>Invalid or expired API token</code>, copy the token again.</Callout>
      </Section>
      <Section title="Pick your language">
        <table>
          <thead><tr><th>Language</th><th>You need</th><th>Install</th><th>Guide</th></tr></thead>
          <tbody>
            <tr><td><strong>Python</strong></td><td>Python 3.11</td><td><code>pip install openping</code></td><td><D to="sdk-python">Python SDK</D></td></tr>
            <tr><td><strong>TypeScript, JavaScript</strong></td><td>Node.js 20</td><td><code>npm install @openping/sdk</code></td><td><D to="sdk-typescript">TypeScript SDK</D></td></tr>
            <tr><td><strong>Go</strong></td><td>Go 1.23</td><td><code>go get github.com/openping-in/OpenPing-SDK/go</code></td><td><D to="sdk-go">Go SDK</D></td></tr>
            <tr><td><strong>PHP</strong></td><td>PHP 8.1</td><td>From GitHub</td><td><D to="sdk-php">PHP SDK</D></td></tr>
            <tr><td><strong>Rust</strong></td><td>Current stable</td><td>From GitHub</td><td><D to="sdk-rust">Rust SDK</D></td></tr>
          </tbody>
        </table>
        <p>All five have the same methods and the same version, 0.1.1. PHP and Rust install from <a href="https://github.com/openping-in/OpenPing-SDK" target="_blank" rel="noreferrer">GitHub</a> for now.</p>
        <p>Another language? Call the API yourself, as in the test above. <a href="https://github.com/openping-in/OpenPing-SDK/blob/main/openapi.json" target="_blank" rel="noreferrer">openapi.json</a> has every path and field, and opens in Postman.</p>
      </Section>
      <Section title="Next">
        <ul>
          <li><D to="integrate">Add OpenPing to your app</D>: what to build, and what you cannot do yet.</li>
          <li><D to="api-reference">API reference</D>: every method, state and error.</li>
          <li><D to="api-fields">API fields</D>: what to send and what you get back.</li>
        </ul>
      </Section>
    </Doc>
  )
}
