import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/sdk-go")({ ssr: true, head: () => docHead("sdk-go"), component: Page })

function Page() {
  return (
    <Doc slug="sdk-go">
      <InShort>
        <ul>
          <li>Install the SDK with <code>go get github.com/openping-in/OpenPing-SDK/go</code>.</li>
          <li>Save two values: your OpenPing address and your token.</li>
          <li>The code parts below go in one file, one after the other.</li>
        </ul>
      </InShort>
      <Section title="Install">
        <p>You need: Go 1.23 or newer, and a folder with a <code>go.mod</code>. To make one, run <code>go mod init my-app</code>.</p>
        <pre><code>{`go get github.com/openping-in/OpenPing-SDK/go`}</code></pre>
        <p>The package is on <a href="https://pkg.go.dev/github.com/openping-in/OpenPing-SDK/go" target="_blank" rel="noreferrer">pkg.go.dev</a>. To get a newer version later:</p>
        <pre><code>{`go get github.com/openping-in/OpenPing-SDK/go@latest`}</code></pre>
        <Callout kind="tip">While the version starts with 0, a change in the second number can change how a method works. Read the <a href="https://github.com/openping-in/OpenPing-SDK/releases" target="_blank" rel="noreferrer">list of changes</a> before you update.</Callout>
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
      <Section title="Send a picture or file">
        <p>First upload the file, then send it. This works only while <code>CanReply</code> is true.</p>
        <pre><code>{`func sendFile(client *openping.APIClient, chatID, kind, path, caption string) error {
	file, err := os.Open(path)
	if err != nil {
		return err
	}
	defer file.Close()
	asset, err := read[Row](client.InboxAPI.Upload(ctx).Kind(kind).File(file).Execute())
	if err != nil {
		return err
	}
	body := openping.NewSendBody()
	body.SetType(kind)
	body.SetAssetId(asset.ID)
	body.SetText(caption)
	_, _, err = client.InboxAPI.Send(ctx, chatID).SendBody(*body).Execute()
	return err
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`err = sendFile(client, chatID, "image", "receipt.png", "Your receipt")`}</code></pre>
        <p>The kind is <code>image</code>, <code>video</code>, <code>audio</code>, <code>document</code> or <code>sticker</code>. Audio and stickers have no caption. See <D to="api-fields" hash="files">the types and sizes</D>.</p>
      </Section>
      <Section title="Save files people send you">
        <p>A message with a file has <code>media</code>. When its state is <code>READY</code>, you can get the file.</p>
        <p>Add <code>"io"</code> to the imports at the top of <code>main.go</code>.</p>
        <pre><code>{`func saveFiles(client *openping.APIClient, chatID string) error {
	thread, err := read[struct {
		Messages []struct {
			Media *struct{ ID, State string }
		}
	}](client.InboxAPI.Messages(ctx, chatID).Execute())
	if err != nil {
		return err
	}
	for _, m := range thread.Messages {
		if m.Media == nil || m.Media.State != "READY" {
			continue
		}
		// The SDK saves the file in the temp folder. Copy it, then remove it there.
		temp, _, err := client.InboxAPI.Download(ctx, m.Media.ID).Execute()
		if err != nil {
			return err
		}
		data, err := io.ReadAll(temp)
		temp.Close()
		os.Remove(temp.Name())
		if err != nil {
			return err
		}
		if err := os.WriteFile(m.Media.ID, data, 0o600); err != nil {
			return err
		}
	}
	return nil
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`err = saveFiles(client, chatID)`}</code></pre>
        <Callout kind="warn"><code>media</code> also has a <code>filename</code>. The other person chose it, so do not use it as a path on your server. The code here uses the id.</Callout>
      </Section>
      <Section title="Import a contact file">
        <p>Use a <code>.csv</code> or <code>.xlsx</code> file with a <code>name</code> and a <code>phone</code> column. OpenPing reads it in the background, so wait until it is done.</p>
        <p>Add <code>"path/filepath"</code> and <code>"time"</code> to the imports at the top of <code>main.go</code>.</p>
        <pre><code>{`type Upload struct {
	ID       string
	Status   string
	Contacts int
}

func importContacts(client *openping.APIClient, path string) (Upload, error) {
	file, err := os.Open(path)
	if err != nil {
		return Upload{}, err
	}
	defer file.Close()
	answer, err := read[struct{ Upload Upload }](client.ContactsAPI.CreateUpload(ctx).FileName(filepath.Base(path)).Body(file).Execute())
	for err == nil && answer.Upload.Status == "IMPORTING" {
		time.Sleep(time.Second)
		answer, err = read[struct{ Upload Upload }](client.ContactsAPI.GetUpload(ctx, answer.Upload.ID).Execute())
	}
	if err == nil && answer.Upload.Status != "DONE" {
		err = fmt.Errorf("the import ended as %s", answer.Upload.Status)
	}
	return answer.Upload, err
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`people, err := importContacts(client, "people.csv")`}</code></pre>
        <p>Other column names? See <D to="integrate" hash="import-a-big-list">Import a big list</D>.</p>
      </Section>
      <Section title="Plan, pause or stop a campaign">
        <p>This one goes to the people from the file, one day from now. A column such as <code>city</code> works in a template too: write <code>contact.city</code>.</p>
        <pre><code>{`func planCampaign(template, uploadID string, at time.Time, key string) (string, error) {
	client := connect()
	client.GetConfig().AddDefaultHeader("Idempotency-Key", key)

	templateID, err := findTemplate(client, template)
	if err != nil {
		return "", err
	}
	body := openping.NewBroadcastCreate("New year offer", templateID)
	body.SetUploadId(uploadID)
	body.SetVariables(map[string]interface{}{"body": map[string]string{"1": "contact.name", "2": "1042"}})
	body.SetScheduledAt(at)
	made, err := read[struct{ Broadcast Row }](client.BroadcastsAPI.CreateBroadcast(ctx).BroadcastCreate(*body).Execute())
	return made.Broadcast.ID, err
}

func stopCampaign(client *openping.APIClient, campaignID string) error {
	if _, _, err := client.BroadcastsAPI.PauseBroadcast(ctx, campaignID).Execute(); err != nil {
		return err
	}
	_, _, err := client.BroadcastsAPI.CancelBroadcast(ctx, campaignID).Execute()
	return err
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`plannedID, err := planCampaign("order_shipped", people.ID, time.Now().Add(24*time.Hour), "new-year-2027")`}</code></pre>
        <p><code>PauseBroadcast</code> stops it for now, and <code>RetryBroadcast</code> continues it. <code>CancelBroadcast</code> stops it for good.</p>
        <Callout kind="warn">If you pause a planned campaign and then continue it, it starts right away. It does not wait for its time.</Callout>
      </Section>
      <Section title="Save a report as a file">
        <p>The CSV has one line for each person, with the result and the reason if it failed.</p>
        <pre><code>{`func saveReport(client *openping.APIClient, campaignID string) error {
	csv, _, err := client.BroadcastsAPI.ExportBroadcast(ctx, campaignID).Execute()
	if err != nil {
		return err
	}
	return os.WriteFile("report.csv", []byte(csv), 0o600)
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`err = saveReport(client, id)`}</code></pre>
      </Section>
      <Section title="Make a template">
        <p>Meta must approve it before you can send it. That can take some minutes or a day.</p>
        <pre><code>{`func makeTemplate(client *openping.APIClient) (string, error) {
	text := openping.NewBodyComponent("Hi {{1}}, your order {{2}} is ready.")
	text.SetExamples([]string{"Priya", "1042"})
	button := openping.NewUrlButton("See order", "https://example.com/orders/{{1}}")
	button.SetExample("https://example.com/orders/1042")

	body := openping.NewTemplateCreate("order_ready", "UTILITY")
	body.SetBody(*text)
	body.SetButtons([]openping.ButtonsInner{openping.UrlButtonAsButtonsInner(button)})
	made, err := read[struct {
		Template struct{ Status string }
	}](client.TemplatesAPI.CreateTemplate(ctx).TemplateCreate(*body).Execute())
	return made.Template.Status, err // PENDING until Meta decides
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`status, err := makeTemplate(client)`}</code></pre>
        <p>Give one example for each blank. Read the state again later with <code>ListTemplates</code>. If Meta says no, the reason is in <code>rejected_reason</code>. See <D to="api-fields" hash="templates">all the fields</D>.</p>
      </Section>
      <Section title="Stop messages to a person">
        <p>Use this when someone turns off messages in your app. Campaigns then skip them, and <code>Send</code> gives the error 409.</p>
        <pre><code>{`func stopMessages(client *openping.APIClient, number string) error {
	found, err := read[struct{ Contacts []Row }](client.ContactsAPI.ListContacts(ctx).Q(number).Execute())
	if err != nil || len(found.Contacts) == 0 {
		return err
	}
	_, _, err = client.ContactsAPI.OptOutContact(ctx, found.Contacts[0].ID).Execute()
	return err // OptInContact allows messages again
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`err = stopMessages(client, "1234000001")`}</code></pre>
        <p>If they answer STOP in WhatsApp, OpenPing does this by itself. See <D to="opt-outs">Opt-outs</D>.</p>
      </Section>
      <Section title="Get all your contacts">
        <p>A list gives at most 200 rows at a time. Ask again until you have them all.</p>
        <pre><code>{`func allContacts(client *openping.APIClient) ([]Row, error) {
	var all []Row
	for {
		page, err := read[struct {
			Contacts []Row
			Total    int
		}](client.ContactsAPI.ListContacts(ctx).Limit(200).Offset(int32(len(all))).Order("asc").Execute())
		if err != nil {
			return nil, err
		}
		all = append(all, page.Contacts...)
		if len(page.Contacts) == 0 || len(all) >= page.Total {
			return all, nil
		}
	}
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`everyone, err := allContacts(client)`}</code></pre>
      </Section>
      <Section title="Handle errors">
        <p>Add <code>"errors"</code> to the imports at the top of <code>main.go</code>.</p>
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
            <tr><td>Answer</td><td><code>interface&#123;&#125;</code>. The <code>read</code> helper above turns it into your struct</td></tr>
          </tbody>
        </table>
        <p>See <D to="api-reference">every method</D>, <D to="api-fields">every field</D>, or the <a href="https://github.com/openping-in/OpenPing-SDK/tree/main/go" target="_blank" rel="noreferrer">Go source code</a>.</p>
      </Section>
    </Doc>
  )
}
