import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H, Note, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/connect-whatsapp")({ ssr: true, head: () => docHead("connect-whatsapp"), component: Page })

function Page() {
  return (
    <Doc slug="connect-whatsapp">
      <p>OpenPing uses Meta’s official WhatsApp Cloud API with your own Meta account. The first time you sign in, OpenPing opens these three steps.</p>

      <H>1. Get four things from Meta</H>
      <Shot name="onboarding" alt="Step 1 lists what you need." />
      <p>Sign in to <a href="https://developers.facebook.com/apps" target="_blank" rel="noreferrer">developers.facebook.com</a> and open your app. If you do not have one, create a Business app and add WhatsApp to it.</p>
      <table>
        <thead><tr><th>What</th><th>Where to find it</th></tr></thead>
        <tbody>
          <tr><td><strong>Access token</strong></td><td>In Meta Business settings, create a <strong>System User</strong>. Make a token for it that never expires, with the permissions <code>whatsapp_business_management</code> and <code>whatsapp_business_messaging</code>.</td></tr>
          <tr><td><strong>WhatsApp Business Account ID</strong></td><td>In your app: WhatsApp, then API Setup.</td></tr>
          <tr><td><strong>Phone number ID</strong></td><td>On the same page. It is an ID, not the phone number itself.</td></tr>
          <tr><td><strong>App secret</strong></td><td>In your app: App settings, then Basic.</td></tr>
        </tbody>
      </table>
      <Note>Do not use the temporary token from API Setup. It stops working after 24 hours. Keep the token and the app secret private, like passwords.</Note>

      <H>2. Connect</H>
      <ol>
        <li>Click <strong>I have them</strong>.</li>
        <li>Paste the four values.</li>
        <li>Click <strong>Connect</strong>.</li>
      </ol>
      <Shot name="onboarding-connect" alt="Step 2: paste the four values from Meta." />
      <p>If your install shows <strong>Connect with Facebook</strong>, you can use that instead. Sign in to Facebook and follow the steps there.</p>

      <H>3. Let Meta tell OpenPing about messages</H>
      <p>This step is called the webhook. Without it, you do not see replies, delivery or read marks.</p>
      <ol>
        <li>In your Meta app, open WhatsApp, then Configuration.</li>
        <li>Copy the <strong>Callback URL</strong> and the <strong>Verify token</strong> from OpenPing and paste them there.</li>
        <li>Click Verify and save.</li>
        <li>Turn on these fields: <code>messages</code>, <code>user_preferences</code>, <code>message_template_status_update</code>, <code>message_template_quality_update</code>, <code>message_template_components_update</code> and <code>template_category_update</code>.</li>
      </ol>

      <H>Check that it works</H>
      <ol>
        <li>From another phone, send “hi” to your business number.</li>
        <li>Open the <D to="inbox">Inbox</D>. The message must appear there.</li>
      </ol>
      <table>
        <thead><tr><th>Problem</th><th>Try this</th></tr></thead>
        <tbody>
          <tr><td>Connect shows an error</td><td>Check that the token has both permissions, and that you used the phone number <strong>ID</strong>.</td></tr>
          <tr><td>Meta cannot verify the Callback URL</td><td>The address must be public and start with <code>https://</code>. An address on your own computer does not work.</td></tr>
          <tr><td>No messages arrive</td><td>Check that the <code>messages</code> field is on.</td></tr>
          <tr><td>It worked, then stopped</td><td>You probably used the 24-hour token. Make a permanent one and connect again.</td></tr>
        </tbody>
      </table>
      <p>Next: <D to="create-a-template">create a template</D>, then <D to="send-a-campaign">send a campaign</D>.</p>
    </Doc>
  )
}
