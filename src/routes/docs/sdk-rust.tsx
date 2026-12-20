import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/sdk-rust")({ ssr: true, head: () => docHead("sdk-rust"), component: Page })

function Page() {
  return (
    <Doc slug="sdk-rust">
      <InShort>
        <ul>
          <li>Install the SDK from GitHub. It is not on crates.io yet.</li>
          <li>Save two values: your OpenPing address and your token.</li>
          <li>The code parts below go in one file, one after the other.</li>
        </ul>
      </InShort>
      <Section title="Install">
        <p>You need: A current stable Rust, and OpenSSL’s development files on Linux.</p>
        <pre><code>{`cargo add openping --git https://github.com/openping-in/OpenPing-SDK --tag v0.1.1
cargo add tokio --features macros,rt-multi-thread,time
cargo add serde_json
cargo add reqwest@0.13 --no-default-features`}</code></pre>
      </Section>
      <Section title="Save your address and token">
        <p>Put them in a file called <code>.env</code>. <D to="api" hash="make-a-token">Make a token</D> first.</p>
        <pre><code>{`OPENPING_URL=https://app.openping.in/api
OPENPING_TOKEN=op_pat_your_token`}</code></pre>
        <p>Use <D to="api" hash="your-address">your own address</D>. Add <code>.env</code> to <code>.gitignore</code>. You do not need any key from Meta.</p>
      </Section>
      <Section title="Connect">
        <p>Put this in <code>src/main.rs</code>.</p>
        <pre><code>{`use std::{collections::HashMap, env, error::Error};

use openping::apis::{self, broadcasts_api, configuration::Configuration, contacts_api, inbox_api};
use openping::models::{BroadcastCreate, ContactCreate, PhoneNumber, ReadBody, SendBody, StartBody};
use serde_json::{Value, json};

type Result<T> = std::result::Result<T, Box<dyn Error>>;

fn connect() -> Result<Configuration> {
    Ok(Configuration {
        base_path: env::var("OPENPING_URL")?,
        bearer_access_token: Some(env::var("OPENPING_TOKEN")?),
        ..Default::default()
    })
}

// Every answer is JSON. This reads one text field from it.
fn text(value: &Value) -> String {
    value.as_str().unwrap_or_default().to_owned()
}

#[tokio::main]
async fn main() -> Result<()> {
    let config = connect()?;
    let list = contacts_api::list_contacts(&config, Some(10), None, None, None, None).await?;
    println!("Contacts: {}", list["total"]);
    Ok(())
}`}</code></pre>
        <p>Run it:</p>
        <pre><code>{`set -a; . ./.env; set +a
cargo run`}</code></pre>
        <Callout kind="done">You see how many contacts you have.</Callout>
      </Section>
      <Section title="Send one message">
        <p>For example, when an order ships. You need an <D to="create-a-template">approved template</D>. Here it is <code>order_shipped</code>, with this text: “Hi {"{{1}}"}, your order {"{{2}}"} is on the way.”</p>
        <pre><code>{`async fn find_template(config: &Configuration, name: &str) -> Result<String> {
    let list = broadcasts_api::list_sendable_templates(config).await?;
    list["templates"]
        .as_array()
        .and_then(|all| all.iter().find(|t| t["name"] == name && t["sendable"] == true))
        .map(|t| text(&t["id"]))
        .ok_or_else(|| format!("No approved template called {name}").into())
}

async fn send_message(config: &Configuration) -> Result<(String, String)> {
    // If the number is already a contact, you get that contact back.
    let person = ContactCreate::new("Priya".into(), PhoneNumber::new("91".into(), "1234000001".into()));
    let made = contacts_api::create_contact(config, person).await?;
    let chat = inbox_api::start_conversation(config, StartBody::new(text(&made["contact"]["id"]))).await?;
    let chat_id = text(&chat["id"]);

    let body = SendBody {
        r#type: Some(openping::models::send_body::Type::Template),
        template_id: Some(Some(find_template(config, "order_shipped").await?)),
        variables: Some(HashMap::from([("body".into(), json!({ "1": "Priya", "2": "1042" }))])),
        ..Default::default()
    };
    let sent = inbox_api::send(config, &chat_id, body).await?;
    Ok((chat_id, text(&sent["message_id"])))
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`let (chat_id, message_id) = send_message(&config).await?;`}</code></pre>
        <Callout kind="warn">This sends a real WhatsApp message. Try it with your own number. Do not repeat it after a timeout before you check the chat: the person can get it twice.</Callout>
      </Section>
      <Section title="Check if it arrived">
        <p>OpenPing sends in the background, so ask again after some seconds.</p>
        <pre><code>{`async fn message_state(config: &Configuration, chat_id: &str, message_id: &str) -> Result<Option<String>> {
    let thread = inbox_api::messages(config, chat_id, None, None).await?;
    // QUEUED, then SENT, DELIVERED, READ
    Ok(thread["messages"]
        .as_array()
        .and_then(|all| all.iter().find(|m| m["id"] == message_id))
        .map(|m| text(&m["state"])))
}`}</code></pre>
        <p>See <D to="api-reference" hash="message-states">all the states</D>.</p>
      </Section>
      <Section title="Send a campaign">
        <p>One template to many contacts. <code>contact.name</code> puts in each person’s own name.</p>
        <pre><code>{`async fn start_campaign(config: &Configuration, people: Vec<String>, key: &str) -> Result<String> {
    let mut body = BroadcastCreate::new("Diwali offer".into(), find_template(config, "order_shipped").await?);
    body.contact_ids = Some(people);
    body.variables = Some(HashMap::from([("body".into(), json!({ "1": "contact.name", "2": "1042" }))]));

    // A client of its own, so the key goes only with this request.
    let headers = HashMap::from([("Idempotency-Key".to_owned(), key.to_owned())]);
    let once = Configuration {
        client: reqwest::Client::builder().default_headers((&headers).try_into()?).build()?,
        ..config.clone()
    };
    let made = broadcasts_api::create_broadcast(&once, body).await?;
    let id = text(&made["broadcast"]["id"]);

    let report = broadcasts_api::broadcast_report(config, &id).await?;
    println!("{} {} {}", report["total"], report["delivered_total"], report["read_total"]);
    Ok(id)
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`let id = start_campaign(&config, people, "diwali-2026").await?;`}</code></pre>
        <Callout kind="tip">The <code>Idempotency-Key</code> stops a double send. If you repeat the call with the same key, you get the first campaign back. Use a new key for each new campaign. Here it goes in with a client of its own.</Callout>
      </Section>
      <Section title="Read and answer chats">
        <p>Run this every minute or so. OpenPing cannot call your server yet, so your code has to ask.</p>
        <pre><code>{`async fn answer_new_chats(config: &Configuration) -> Result<()> {
    let list = inbox_api::conversations(config, None, Some(true), None, None).await?;
    for chat in list["conversations"].as_array().into_iter().flatten() {
        let chat_id = text(&chat["id"]);
        let thread = inbox_api::messages(config, &chat_id, None, None).await?;
        let mut fresh = false;
        for message in thread["messages"].as_array().into_iter().flatten() {
            if message["direction"] == "IN" && message["seq"].as_i64() > chat["read_seq"].as_i64() {
                fresh = true;
                println!("{} {}", text(&chat["phone"]), text(&message["content"]["text"]));
            }
        }
        if fresh && chat["can_reply"] == true {
            let reply = SendBody { text: Some("Thanks! We will call you soon.".into()), ..Default::default() };
            inbox_api::send(config, &chat_id, reply).await?;
        }
        let through = thread["through_seq"].as_i64().unwrap_or(0) as i32;
        inbox_api::read(config, &chat_id, ReadBody::new(through)).await?;
    }
    Ok(())
}`}</code></pre>
        <p><code>can_reply</code> is true for 24 hours after the person’s last message. After that, send a template.</p>
      </Section>
      <Section title="Send a picture or file">
        <p>First upload the file, then send it. This works only while <code>can_reply</code> is true.</p>
        <pre><code>{`async fn send_file(config: &Configuration, chat_id: &str, path: &str, caption: &str) -> Result<()> {
    let asset = inbox_api::upload(config, "image", path.into()).await?;
    let body = SendBody {
        r#type: Some(openping::models::send_body::Type::Image),
        asset_id: Some(Some(text(&asset["id"]))),
        text: Some(caption.into()),
        ..Default::default()
    };
    inbox_api::send(config, chat_id, body).await?;
    Ok(())
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`send_file(&config, &chat_id, "receipt.png", "Your receipt").await?;`}</code></pre>
        <p>The kind is <code>image</code>, <code>video</code>, <code>audio</code>, <code>document</code> or <code>sticker</code>. Audio and stickers have no caption. For a PDF, use the kind <code>document</code> in both places. See <D to="api-fields" hash="files">the types and sizes</D>.</p>
      </Section>
      <Section title="Save files people send you">
        <p>A message with a file has <code>media</code>. When its state is <code>READY</code>, you can get the file.</p>
        <pre><code>{`async fn save_files(config: &Configuration, chat_id: &str) -> Result<()> {
    let thread = inbox_api::messages(config, chat_id, None, None).await?;
    for message in thread["messages"].as_array().into_iter().flatten() {
        let media = &message["media"];
        if media["state"] == "READY" {
            let id = text(&media["id"]);
            let file = inbox_api::download(config, &id).await?;
            std::fs::write(&id, file.bytes().await?)?;
        }
    }
    Ok(())
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`save_files(&config, &chat_id).await?;`}</code></pre>
        <Callout kind="warn"><code>media</code> also has a <code>filename</code>. The other person chose it, so do not use it as a path on your server. The code here uses the id.</Callout>
      </Section>
      <Section title="Import a contact file">
        <p>Use a <code>.csv</code> or <code>.xlsx</code> file with a <code>name</code> and a <code>phone</code> column. OpenPing reads it in the background, so wait until it is done.</p>
        <pre><code>{`async fn import_contacts(config: &Configuration, path: &str) -> Result<String> {
    let made = contacts_api::create_upload(config, "people.csv", path.into(), None).await?;
    let id = text(&made["upload"]["id"]);
    loop {
        let upload = &contacts_api::get_upload(config, &id).await?["upload"];
        match text(&upload["status"]).as_str() {
            "IMPORTING" => tokio::time::sleep(std::time::Duration::from_secs(1)).await,
            "DONE" => return Ok(id),
            other => return Err(format!("The import ended as {other}").into()),
        }
    }
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`let people_file = import_contacts(&config, "people.csv").await?;`}</code></pre>
        <p>Other column names? See <D to="integrate" hash="import-a-big-list">Import a big list</D>.</p>
      </Section>
      <Section title="Plan, pause or stop a campaign">
        <p>This one goes to the people from the file, one day from now. A column such as <code>city</code> works in a template too: write <code>contact.city</code>.</p>
        <pre><code>{`async fn plan_campaign(config: &Configuration, upload_id: String, at: &str, key: &str) -> Result<String> {
    let mut body = BroadcastCreate::new("New year offer".into(), find_template(config, "order_shipped").await?);
    body.upload_id = Some(Some(upload_id));
    body.variables = Some(HashMap::from([("body".into(), json!({ "1": "contact.name", "2": "1042" }))]));
    body.scheduled_at = Some(Some(at.parse()?));

    let headers = HashMap::from([("Idempotency-Key".to_owned(), key.to_owned())]);
    let once = Configuration {
        client: reqwest::Client::builder().default_headers((&headers).try_into()?).build()?,
        ..config.clone()
    };
    let made = broadcasts_api::create_broadcast(&once, body).await?;
    Ok(text(&made["broadcast"]["id"]))
}

async fn stop_campaign(config: &Configuration, id: &str) -> Result<()> {
    broadcasts_api::pause_broadcast(config, id).await?;
    broadcasts_api::cancel_broadcast(config, id).await?;
    Ok(())
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`let planned = plan_campaign(&config, people_file, "2027-01-01T09:00:00+05:30", "new-year-2027").await?;`}</code></pre>
        <p><code>pause_broadcast</code> stops it for now, and <code>retry_broadcast</code> continues it. <code>cancel_broadcast</code> stops it for good.</p>
        <Callout kind="warn">If you pause a planned campaign and then continue it, it starts right away. It does not wait for its time.</Callout>
      </Section>
      <Section title="Save a report as a file">
        <p>The CSV has one line for each person, with the result and the reason if it failed.</p>
        <pre><code>{`async fn save_report(config: &Configuration, id: &str) -> Result<()> {
    std::fs::write("report.csv", broadcasts_api::export_broadcast(config, id).await?)?;
    Ok(())
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`save_report(&config, &id).await?;`}</code></pre>
      </Section>
      <Section title="Make a template">
        <p>Meta must approve it before you can send it. That can take some minutes or a day.</p>
        <pre><code>{`use openping::apis::templates_api;
use openping::models::{BodyComponent, ButtonsInner, TemplateCreate, UrlButton, template_create::Category};

async fn make_template(config: &Configuration) -> Result<String> {
    let mut body = BodyComponent::new("Hi {{1}}, your order {{2}} is ready.".into());
    body.examples = Some(vec!["Priya".into(), "1042".into()]);
    let mut button = UrlButton::new("See order".into(), "https://example.com/orders/{{1}}".into());
    button.example = Some(Some("https://example.com/orders/1042".into()));

    let mut template = TemplateCreate::new("order_ready".into(), Category::Utility);
    template.body = Some(Some(Box::new(body)));
    template.buttons = Some(vec![ButtonsInner::Url(Box::new(button))]);
    let made = templates_api::create_template(config, template).await?;
    Ok(text(&made["template"]["status"])) // PENDING until Meta decides
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`let status = make_template(&config).await?;`}</code></pre>
        <p>Give one example for each blank. Read the state again later with <code>list_templates</code>. If Meta says no, the reason is in <code>rejected_reason</code>. See <D to="api-fields" hash="templates">all the fields</D>.</p>
      </Section>
      <Section title="Stop messages to a person">
        <p>Use this when someone turns off messages in your app. Campaigns then skip them, and <code>send</code> gives the error 409.</p>
        <pre><code>{`async fn stop_messages(config: &Configuration, number: &str) -> Result<()> {
    let found = contacts_api::list_contacts(config, None, None, Some(number), None, None).await?;
    if let Some(person) = found["contacts"].get(0) {
        contacts_api::opt_out_contact(config, &text(&person["id"])).await?;
    }
    Ok(()) // opt_in_contact allows messages again
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`stop_messages(&config, "1234000001").await?;`}</code></pre>
        <p>If they answer STOP in WhatsApp, OpenPing does this by itself. See <D to="opt-outs">Opt-outs</D>.</p>
      </Section>
      <Section title="Get all your contacts">
        <p>A list gives at most 200 rows at a time. Ask again until you have them all.</p>
        <pre><code>{`async fn all_contacts(config: &Configuration) -> Result<Vec<Value>> {
    let mut all = Vec::new();
    loop {
        let page = contacts_api::list_contacts(config, Some(200), Some(all.len() as i32), None, None, Some("asc")).await?;
        let rows = page["contacts"].as_array().cloned().unwrap_or_default();
        let done = rows.is_empty();
        all.extend(rows);
        if done || all.len() as i64 >= page["total"].as_i64().unwrap_or(0) {
            return Ok(all);
        }
    }
}`}</code></pre>
        <p>Call it from <code>main</code>:</p>
        <pre><code>{`let everyone = all_contacts(&config).await?;`}</code></pre>
      </Section>
      <Section title="Handle errors">
        <pre><code>{`async fn say_hello(config: &Configuration, chat_id: &str) {
    let hello = SendBody { text: Some("Hello".into()), ..Default::default() };
    match inbox_api::send(config, chat_id, hello).await {
        Ok(sent) => println!("Queued: {}", sent["message_id"]),
        Err(apis::Error::ResponseError(refused)) => println!("{} {}", refused.status, refused.content),
        Err(error) => println!("Could not reach OpenPing: {error}"),
    }
}`}</code></pre>
        <p><code>Error::ResponseError</code> has <code>status</code> and <code>content</code>. See <D to="api-reference" hash="errors">what each number means</D>.</p>
      </Section>
      <Section title="How names look">
        <table>
          <thead><tr><th>What</th><th>In Rust</th></tr></thead>
          <tbody>
            <tr><td>Method</td><td><code>create_contact</code></td></tr>
            <tr><td>Field you send</td><td><code>template_id</code></td></tr>
            <tr><td>Answer</td><td>A <code>serde_json::Value</code>: <code>answer["total"]</code></td></tr>
          </tbody>
        </table>
        <p>See <D to="api-reference">every method</D>, <D to="api-fields">every field</D>, or the <a href="https://github.com/openping-in/OpenPing-SDK/tree/main/rust" target="_blank" rel="noreferrer">Rust source code</a>.</p>
      </Section>
    </Doc>
  )
}
