import { createFileRoute } from "@tanstack/react-router"

import { Callout, D, Doc, InShort, Section } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/sdk-rust")({ ssr: true, head: () => docHead("sdk-rust"), component: Page })

function Page() {
  return (
    <Doc slug="sdk-rust">
      <InShort>
        <ul>
          <li>Install the SDK from GitHub. It is not on a package site yet.</li>
          <li>Save two values: your OpenPing address and your token.</li>
          <li>The code parts below go in one file, one after the other.</li>
        </ul>
      </InShort>
      <Section title="Install">
        <p>You need: A current stable Rust, and OpenSSL’s development files on Linux.</p>
        <pre><code>{`cargo add openping --git https://github.com/openping-in/OpenPing-SDK
cargo add tokio --features macros,rt-multi-thread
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
        <p>See <D to="api-reference">every method</D>, or the <a href="https://github.com/openping-in/OpenPing-SDK/tree/main/rust" target="_blank" rel="noreferrer">Rust source code</a>.</p>
      </Section>
    </Doc>
  )
}
