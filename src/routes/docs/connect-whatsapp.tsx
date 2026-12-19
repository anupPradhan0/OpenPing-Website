import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section, Shot, Step, Steps } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/connect-whatsapp")({ ssr: true, head: () => docHead("connect-whatsapp"), component: Page })

function Page() {
  return (
    <Doc slug="connect-whatsapp">
      <InShort>
        <ul>
          <li>You connect once. OpenPing opens this by itself the first time you sign in.</li>
          <li>You copy <strong>four things</strong> from Meta and paste them into OpenPing.</li>
          <li>You need a Meta Business account, and a phone number for WhatsApp Business.</li>
        </ul>
      </InShort>
      <Section title="Get four things from Meta">
        <p>Open a text file and paste each thing into it as you find it.</p>
        <Steps>
          <Step title="Open your Meta app">
            <p>Go to <a href="https://developers.facebook.com/apps" target="_blank" rel="noreferrer">developers.facebook.com/apps</a> and sign in. Click your app. No app yet? Create one of the type Business, and add WhatsApp to it.</p>
          </Step>
          <Step title="Copy the two IDs">
            <p>In your app, open <strong>WhatsApp</strong>, then <strong>API Setup</strong>. Copy the <strong>Phone number ID</strong> and the <strong>WhatsApp Business Account ID</strong>.</p>
          </Step>
          <Step title="Copy the app secret">
            <p>Open <strong>App settings</strong>, then <strong>Basic</strong>. Next to App secret, click <strong>Show</strong> and copy it.</p>
          </Step>
          <Step title="Make an access token">
            <p>Open Meta Business settings, then <strong>System users</strong>. Add a system user and give it your app and your WhatsApp account. Click <strong>Generate token</strong> and choose <strong>Never</strong> for when it ends. Tick <code>whatsapp_business_management</code> and <code>whatsapp_business_messaging</code>. Copy the token.</p>
          </Step>
        </Steps>
        <Callout kind="warn">Do not use the token from the API Setup page. It stops after 24 hours. Keep the token and the app secret private, like a password.</Callout>
      </Section>
      <Section title="Paste them into OpenPing">
        <Steps>
          <Step title="Click I have them">
            <Shot name="wa-have" />
          </Step>
          <Step title="Paste each thing into its box">
            <Shot name="wa-paste" />
          </Step>
        </Steps>
        <Callout kind="tip">If you see a button <strong>Connect with Facebook</strong>, you can use it instead. Sign in to Facebook and follow the screens.</Callout>
      </Section>
      <Section title="Let messages come in">
        <p>Without this part you can send, but you do not see answers. OpenPing shows you two things to copy: the <strong>Callback URL</strong> and the <strong>Verify token</strong>.</p>
        <Steps>
          <Step title="Open your Meta app again">
            <p>Click <strong>WhatsApp</strong>, then <strong>Configuration</strong>.</p>
          </Step>
          <Step title="Paste both and save">
            <p>Paste the Callback URL and the Verify token, then click <strong>Verify and save</strong>.</p>
          </Step>
          <Step title="Turn on the messages">
            <p>In the list of webhook fields, turn on <code>messages</code>, <code>user_preferences</code>, <code>message_template_status_update</code>, <code>message_template_quality_update</code>, <code>message_template_components_update</code> and <code>template_category_update</code>.</p>
          </Step>
        </Steps>
      </Section>
      <Section title="Check that it works">
        <Steps>
          <Step title="Send “hi” from another phone to your WhatsApp number" />
          <Step title="Open the Inbox">
            <Shot name="open-inbox" />
          </Step>
        </Steps>
        <Callout kind="done">your “hi” is in the Inbox. Next, <D to="create-a-template">write your first template</D>.</Callout>
      </Section>
      <Section title="If it does not work">
        <table>
          <thead><tr><th>What happens</th><th>What to do</th></tr></thead>
          <tbody>
            <tr><td><strong>Connect shows an error</strong></td><td>Check that the token has both permissions. Check that you pasted the phone number ID, not the phone number.</td></tr>
            <tr><td><strong>Meta cannot verify the Callback URL</strong></td><td>The address must be public and start with https. An address on your own computer does not work.</td></tr>
            <tr><td><strong>No messages come in</strong></td><td>Check that <code>messages</code> is on in the list of webhook fields.</td></tr>
            <tr><td><strong>It worked, and then it stopped</strong></td><td>You used the 24-hour token. Make a new one that never ends, and connect again.</td></tr>
          </tbody>
        </table>
      </Section>
    </Doc>
  )
}
