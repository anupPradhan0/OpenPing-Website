import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/sdk-go")({ ssr: true, head: () => docHead("sdk-go"), component: Page })

function Page() {
  return (
    <Doc slug="sdk-go">
      <InShort>
        <ul>
          <li>Install the SDK from GitHub. It is not on a package site yet.</li>
          <li>Save two values: your OpenPing address and your token.</li>
          <li>The code parts below go in one file, one after the other.</li>
        </ul>
      </InShort>
      <Section title="Install">
        <p>You need: Go 1.23 or newer.</p>
        <pre><code>{`git clone https://github.com/openping-in/OpenPing-SDK.git
go mod edit -replace github.com/openping-in/OpenPing-SDK/go=./OpenPing-SDK/go
go get github.com/openping-in/OpenPing-SDK/go`}</code></pre>
        <p>Run this in a folder that has a <code>go.mod</code>. The <code>replace</code> line is needed: without it, Go refuses the package.</p>
      </Section>
      <Section title="Save your address and token">
        <p>Put them in a file called <code>.env</code>. <D to="api" hash="make-a-token">Make a token</D> first.</p>
        <pre><code>{`OPENPING_URL=https://app.openping.in/api
OPENPING_TOKEN=op_pat_your_token`}</code></pre>
        <p>Use <D to="api" hash="your-address">your own address</D>. Add <code>.env</code> to <code>.gitignore</code>. You do not need any key from Meta.</p>
      </Section>
      <Section title="Connect">
        <p>Put this in <code>main.go</code>.</p>
        <pre><code>{`package main

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"log"
	"net/http"
	"os"

	openping "github.com/openping-in/OpenPing-SDK/go"
)

var ctx = context.Background()

func connect() *openping.APIClient {
	config := openping.NewConfiguration()
	config.Servers = openping.ServerConfigurations{{URL: os.Getenv("OPENPING_URL")}}
	config.AddDefaultHeader("Authorization", "Bearer "+os.Getenv("OPENPING_TOKEN"))
	return openping.NewAPIClient(config)
}

// The SDK gives answers as interface{}. This turns one into your own struct.
func read[T any](answer interface{}, _ *http.Response, err error) (T, error) {
	var out T
	if err != nil {
		return out, err
	}
	raw, err := json.Marshal(answer)
	if err != nil {
		return out, err
	}
	return out, json.Unmarshal(raw, &out)
}

type Row struct {
	ID string \`json:"id"\`
}

func main() {
	client := connect()
	list, err := read[struct{ Total int }](client.ContactsAPI.ListContacts(ctx).Limit(10).Execute())
	if err != nil {
		log.Fatal(err)
	}
	fmt.Println("Contacts:", list.Total)
}`}</code></pre>
        <p>Run it:</p>
        <pre><code>{`set -a; . ./.env; set +a
go run .`}</code></pre>
        <Callout kind="done">You see how many contacts you have.</Callout>
      </Section>
      <Section title="Send one message">
        <p>For example, when an order ships. You need an <D to="create-a-template">approved template</D>. Here it is <code>order_shipped</code>, with this text: “Hi {"{{1}}"}, your order {"{{2}}"} is on the way.”</p>
        <pre><code>{`func findTemplate(client *openping.APIClient, name string) (string, error) {
	list, err := read[struct {
		Templates []struct {
			ID       string
			Name     string
			Sendable bool
		}
	}](client.BroadcastsAPI.ListSendableTemplates(ctx).Execute())
	if err != nil {
		return "", err
	}
	for _, t := range list.Templates {
		if t.Name == name && t.Sendable {
			return t.ID, nil
		}
	}
	return "", fmt.Errorf("no approved template called %s", name)
}

func sendMessage(client *openping.APIClient, name, countryCode, number, template string, values map[string]string) (chatID, messageID string, err error) {
	// If the number is already a contact, you get that contact back.
	person := openping.NewContactCreate(name, *openping.NewPhoneNumber(countryCode, number))
	made, err := read[struct{ Contact Row }](client.ContactsAPI.CreateContact(ctx).ContactCreate(*person).Execute())
	if err != nil {
		return "", "", err
	}
	chat, err := read[Row](client.InboxAPI.StartConversation(ctx).StartBody(*openping.NewStartBody(made.Contact.ID)).Execute())
	if err != nil {
		return "", "", err
	}
	templateID, err := findTemplate(client, template)
	if err != nil {
		return "", "", err
	}
	body := openping.NewSendBody()
	body.SetType("template")
	body.SetTemplateId(templateID)
	body.SetVariables(map[string]interface{}{"body": values})
	sent, err := read[struct {
		MessageID string \`json:"message_id"\`
	}](client.InboxAPI.Send(ctx, chat.ID).SendBody(*body).Execute())
	return chat.ID, sent.MessageID, err
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`chatID, messageID, err := sendMessage(client, "Priya", "91", "1234000001", "order_shipped",
	map[string]string{"1": "Priya", "2": "1042"})`}</code></pre>
        <Callout kind="warn">This sends a real WhatsApp message. Try it with your own number. Do not repeat it after a timeout before you check the chat: the person can get it twice.</Callout>
      </Section>
      <Section title="Check if it arrived">
        <p>OpenPing sends in the background, so ask again after some seconds.</p>
        <pre><code>{`func messageState(client *openping.APIClient, chatID, messageID string) (string, error) {
	thread, err := read[struct {
		Messages []struct{ ID, State string }
	}](client.InboxAPI.Messages(ctx, chatID).Execute())
	for _, m := range thread.Messages {
		if m.ID == messageID {
			return m.State, err // QUEUED, then SENT, DELIVERED, READ
		}
	}
	return "", err
}`}</code></pre>
        <p>See <D to="api-reference" hash="message-states">all the states</D>.</p>
      </Section>
      <Section title="Send a campaign">
        <p>One template to many contacts. <code>contact.name</code> puts in each person’s own name.</p>
        <pre><code>{`func startCampaign(name, template string, contactIDs []string, values map[string]string, key string) (string, error) {
	// A client of its own, so the key goes only with this request.
	client := connect()
	client.GetConfig().AddDefaultHeader("Idempotency-Key", key)

	templateID, err := findTemplate(client, template)
	if err != nil {
		return "", err
	}
	body := openping.NewBroadcastCreate(name, templateID)
	for i := range contactIDs {
		body.ContactIds = append(body.ContactIds, &contactIDs[i])
	}
	body.SetVariables(map[string]interface{}{"body": values})
	made, err := read[struct{ Broadcast Row }](client.BroadcastsAPI.CreateBroadcast(ctx).BroadcastCreate(*body).Execute())
	return made.Broadcast.ID, err
}

type Report struct {
	Total     int
	Delivered int \`json:"delivered_total"\`
	Read      int \`json:"read_total"\`
}

func report(client *openping.APIClient, campaignID string) (Report, error) {
	return read[Report](client.BroadcastsAPI.BroadcastReport(ctx, campaignID).Execute())
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`id, err := startCampaign("Diwali offer", "order_shipped", contactIDs,
	map[string]string{"1": "contact.name", "2": "1042"}, "diwali-2026")`}</code></pre>
        <Callout kind="tip">The <code>Idempotency-Key</code> stops a double send. If you repeat the call with the same key, you get the first campaign back. Use a new key for each new campaign. Here it goes in with a client of its own.</Callout>
      </Section>
      <Section title="Read and answer chats">
        <p>Run this every minute or so. OpenPing cannot call your server yet, so your code has to ask.</p>
        <pre><code>{`func answerNewChats(client *openping.APIClient) error {
	list, err := read[struct {
		Conversations []struct {
			ID, Phone string
			ReadSeq   int  \`json:"read_seq"\`
			CanReply  bool \`json:"can_reply"\`
		}
	}](client.InboxAPI.Conversations(ctx).Unread(true).Execute())
	if err != nil {
		return err
	}
	for _, chat := range list.Conversations {
		thread, err := read[struct {
			ThroughSeq int32 \`json:"through_seq"\`
			Messages   []struct {
				Seq       int
				Direction string
				Content   struct{ Text string }
			}
		}](client.InboxAPI.Messages(ctx, chat.ID).Execute())
		if err != nil {
			return err
		}
		fresh := false
		for _, m := range thread.Messages {
			if m.Direction == "IN" && m.Seq > chat.ReadSeq {
				fresh = true
				fmt.Println(chat.Phone, m.Content.Text)
			}
		}
		if fresh && chat.CanReply {
			reply := openping.NewSendBody()
			reply.SetText("Thanks! We will call you soon.")
			if _, _, err := client.InboxAPI.Send(ctx, chat.ID).SendBody(*reply).Execute(); err != nil {
				return err
			}
		}
		seen := openping.NewReadBody(thread.ThroughSeq)
		if _, _, err := client.InboxAPI.Read(ctx, chat.ID).ReadBody(*seen).Execute(); err != nil {
			return err
		}
	}
	return nil
}`}</code></pre>
        <p><code>can_reply</code> is true for 24 hours after the person’s last message. After that, send a template.</p>
      </Section>
      <Section title="Handle errors">
        <pre><code>{`func explain(err error) {
	var refused *openping.GenericOpenAPIError
	if errors.As(err, &refused) {
		fmt.Println(refused.Error(), string(refused.Body()))
		return
	}
	fmt.Println("Could not reach OpenPing:", err)
}`}</code></pre>
        <p><code>GenericOpenAPIError</code> has the status in <code>Error()</code> and OpenPing’s answer in <code>Body()</code>. See <D to="api-reference" hash="errors">what each number means</D>.</p>
      </Section>
      <Section title="How names look">
        <table>
          <thead><tr><th>What</th><th>In Go</th></tr></thead>
          <tbody>
            <tr><td>Method</td><td><code>CreateContact</code></td></tr>
            <tr><td>Field you send</td><td><code>SetTemplateId</code></td></tr>
            <tr><td>Answer</td><td><code>interface&#123;&#125;</code>. The <code>read</code> helper below turns it into your struct</td></tr>
          </tbody>
        </table>
        <p>See <D to="api-reference">every method</D>, or the <a href="https://github.com/openping-in/OpenPing-SDK/tree/main/go" target="_blank" rel="noreferrer">Go source code</a>.</p>
      </Section>
    </Doc>
  )
}
