import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/self-host")({ ssr: true, head: () => docHead("self-host"), component: Page })

function Page() {
  return (
    <Doc slug="self-host">
      <InShort>
        <ul>
          <li>This page is for people who want to run OpenPing on their own computer or server. It is free.</li>
          <li><strong>Does someone else run OpenPing for you? Skip this page.</strong></li>
          <li>You type six commands. The first start takes some minutes.</li>
        </ul>
      </InShort>
      <Section title="What you need">
        <ul>
          <li>Git, and <a href="https://docs.docker.com/get-docker/" target="_blank" rel="noreferrer">Docker</a> with Compose.</li>
          <li>On Windows, use a WSL 2 terminal.</li>
        </ul>
      </Section>
      <Section title="Start it">
        <Steps>
          <Step title="Get the code">
            <pre><code>{`git clone https://github.com/openping-in/OpenPing.git
cd OpenPing`}</code></pre>
          </Step>
          <Step title="Make the settings file">
            <p>This also puts a random secret in it.</p>
            <pre><code>{`cp api/.env.example api/.env
SECRET=$(openssl rand -hex 32)
sed -i.bak "s/change-me.*/$SECRET/" api/.env`}</code></pre>
          </Step>
          <Step title="Install the web app’s packages">
            <pre><code>{`docker compose run --rm --no-deps -e CI=true \\
  frontend pnpm install --frozen-lockfile`}</code></pre>
          </Step>
          <Step title="Start everything">
            <pre><code>{`docker compose up -d --build`}</code></pre>
          </Step>
          <Step title="Make your account">
            <p>Open <code>http://localhost:3000</code> in your browser. The first account is the owner. After that, sign-up closes.</p>
          </Step>
          <Step title="Run the start command once more">
            <p>Do this only after the first start. The part that sends campaigns can stop if it starts before the database is ready.</p>
            <pre><code>{`docker compose up -d`}</code></pre>
          </Step>
        </Steps>
        <Callout kind="done"><code>docker compose ps</code> shows <strong>flow-worker</strong> in the list. Now <D to="connect-whatsapp">connect WhatsApp</D>.</Callout>
      </Section>
      <Section title="Settings you may need">
        <p>Change them in <code>api/.env</code>, then run <code>docker compose up -d</code> again.</p>
        <table>
          <thead><tr><th>Setting</th><th>What it does</th></tr></thead>
          <tbody>
            <tr><td><code>DEFAULT_COUNTRY_CODE</code></td><td>The code for phone numbers without one. It is 91 (India)</td></tr>
            <tr><td><code>INBOX_REPLIES_ENABLED</code></td><td>Set it to true to answer from the Inbox</td></tr>
            <tr><td><code>INBOX_MEDIA_ENABLED</code></td><td>Set it to true to send photos and files</td></tr>
            <tr><td><code>PUBLIC_API_URL</code></td><td>The public address that Meta uses</td></tr>
          </tbody>
        </table>
        <Callout kind="warn">Never run <code>docker compose down -v</code> on an OpenPing you use. It deletes all your data.</Callout>
        <p>Before you put it on the internet, change the example passwords and use https. More for developers is in the <a href="https://github.com/openping-in/OpenPing#readme" target="_blank" rel="noreferrer">README on GitHub</a>.</p>
      </Section>
    </Doc>
  )
}
