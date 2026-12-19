import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H, Note } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/self-host")({ ssr: true, head: () => docHead("self-host"), component: Page })

function Page() {
  return (
    <Doc slug="self-host">
      <p>The open-source edition is free. If someone else runs OpenPing for you, skip this page.</p>

      <H>What you need</H>
      <p>Git, and <a href="https://docs.docker.com/get-docker/" target="_blank" rel="noreferrer">Docker</a> with Compose. On Windows, use a WSL 2 terminal.</p>

      <H>Start it on your computer</H>
      <ol>
        <li>Get the code:
          <pre><code>{`git clone https://github.com/openping-in/OpenPing.git
cd OpenPing`}</code></pre>
        </li>
        <li>Make the settings file, with a random secret in it:
          <pre><code>{`cp api/.env.example api/.env
SECRET=$(openssl rand -hex 32)
sed -i.bak "s/change-me.*/$SECRET/" api/.env`}</code></pre>
        </li>
        <li>Install the web app’s packages:
          <pre><code>{`docker compose run --rm --no-deps -e CI=true \\
  frontend pnpm install --frozen-lockfile`}</code></pre>
        </li>
        <li>Start everything. The first time takes a few minutes:
          <pre><code>docker compose up -d --build</code></pre>
        </li>
        <li>Open <code>http://localhost:3000</code> and create the first account. After that, sign-up closes.</li>
        <li>After the first start, run this once more. The worker that sends campaigns can stop if it starts before the database is ready:
          <pre><code>docker compose up -d</code></pre>
        </li>
      </ol>
      <p>If campaigns stay on Queued, run <code>docker compose ps</code>. The list must show <code>flow-worker</code>.</p>
      <p>Now <D to="connect-whatsapp">connect WhatsApp</D>. To get replies from WhatsApp, your install needs a public <code>https://</code> address.</p>

      <H>Useful settings</H>
      <p>Change these in <code>api/.env</code>, then run <code>docker compose up -d</code> again.</p>
      <table>
        <thead><tr><th>Setting</th><th>What it does</th></tr></thead>
        <tbody>
          <tr><td><code>DEFAULT_COUNTRY_CODE</code></td><td>The code for imported numbers without one. It is 91 (India) unless you change it.</td></tr>
          <tr><td><code>INBOX_REPLIES_ENABLED</code></td><td>Lets your team reply from the Inbox.</td></tr>
          <tr><td><code>INBOX_MEDIA_ENABLED</code></td><td>Lets your team send files from the Inbox.</td></tr>
          <tr><td><code>PUBLIC_API_URL</code></td><td>The public address shown in the webhook step.</td></tr>
        </tbody>
      </table>
      <Note>Never run <code>docker compose down -v</code> on an install you use. It deletes all your data.</Note>
      <p>More for developers is in the <a href="https://github.com/openping-in/OpenPing#readme" target="_blank" rel="noreferrer">README on GitHub</a>.</p>
    </Doc>
  )
}
