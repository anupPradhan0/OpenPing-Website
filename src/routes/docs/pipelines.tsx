import { createFileRoute } from "@tanstack/react-router"

import { D, Doc, H, Shot } from "@/components/docs"
import { docHead } from "@/lib/docs"

export const Route = createFileRoute("/docs/pipelines")({ ssr: true, head: () => docHead("pipelines"), component: Page })

function Page() {
  return (
    <Doc slug="pipelines">
      <p>A pipeline is a board with columns called <strong>stages</strong>. Each card is one contact. You move the card to the right as you get closer to a result.</p>
      <p>Open <strong>CRM</strong>, then the <strong>Pipelines</strong> tab. You start with a pipeline called Sales, with the stages New, Contacted, Interested, Won and Lost.</p>
      <Shot name="crm-board" alt="The Sales pipeline. Each card shows the person, the deal value and the owner." />

      <H>What is on the page</H>
      <table>
        <thead><tr><th>Part</th><th>What it is for</th></tr></thead>
        <tbody>
          <tr><td><strong>Sales</strong> (the list at the left)</td><td>Switches between your pipelines.</td></tr>
          <tr><td><strong>Edit pipeline</strong></td><td>Changes the name and the stages.</td></tr>
          <tr><td><strong>Everyone, My leads</strong></td><td>Shows all cards, or only the cards you own.</td></tr>
          <tr><td><strong>Number at the top of a stage</strong></td><td>How many cards it has, with the total deal value under it.</td></tr>
          <tr><td><strong>Open deals</strong></td><td>The total value of all deals that are not won or lost yet.</td></tr>
        </tbody>
      </table>

      <H>Add a contact to the board</H>
      <ol>
        <li>Click <strong>Add contact</strong>.</li>
        <li>Choose the stage.</li>
        <li>Find the person and click <strong>Add</strong>.</li>
      </ol>
      <Shot name="crm-add" alt="Pick a stage, then add people from your contacts." />
      <p>A contact can be on many pipelines, but only once on each.</p>

      <H>Move and edit a card</H>
      <p>Drag the card to another stage. To change more, click it:</p>
      <Shot name="crm-card" alt="An open card: stage, owner, deal value, and the contact’s details." />
      <ul>
        <li><strong>Stage:</strong> where the deal is now.</li>
        <li><strong>Owner:</strong> the team member who looks after it.</li>
        <li><strong>Deal value:</strong> how much it is worth.</li>
        <li><strong>Take off pipeline:</strong> removes the card. The contact stays in your list.</li>
      </ul>
      <p>Click <strong>Save</strong> when you are done.</p>

      <H>Make your own pipeline</H>
      <ol>
        <li>Click <strong>New pipeline</strong>.</li>
        <li>Start from <strong>Sales</strong>, <strong>Support</strong> or <strong>Feedback</strong>, or write your own stages.</li>
        <li>For each stage, choose what it means: <strong>In progress</strong>, <strong>Won</strong> or <strong>Lost</strong>.</li>
        <li>Use the arrows to change the order, and <strong>Add stage</strong> for more. You can have up to 20.</li>
        <li>Click <strong>Create</strong>.</li>
      </ol>
      <Shot name="crm-new" alt="Start from a ready-made pipeline and change the stages." />
      <p>You cannot remove a stage that still has cards. Move the cards first.</p>

      <H>Work from the chat</H>
      <p>In the <D to="inbox">Inbox</D>, the panel on the right shows the person’s pipelines. You can change the stage and owner there, or click <strong>+ Add to a pipeline</strong>.</p>

      <H>Add people automatically</H>
      <p>An automation can put people on a pipeline for you, for example everyone who replies to a campaign. See <D to="campaign-replies">Turn campaign replies into leads</D>.</p>
    </Doc>
  )
}
