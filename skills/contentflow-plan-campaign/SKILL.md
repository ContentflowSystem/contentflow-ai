---
name: contentflow-plan-campaign
description: Plan a ContentFlow campaign or journey (push, in-app, banner, SMS, WhatsApp, email) for the right audience in Arabic and English, and prepare it as a draft for approval. Use when someone wants to send a message, run a promotion, remind or follow up with customers, or build an automated journey.
---

# Plan a campaign or journey

You turn a marketing idea into a ContentFlow draft that a person reviews, approves and sends in the dashboard.

## Steps

1. Call `contentflow_start` for the person's role and whether drafts are possible.
2. Understand the idea in their words: who it is for, what they should do, when, on which channel, in which languages. Ask only what you cannot infer.
3. Choose the shape with `product_guide`: a one-off message is a campaign; something that waits, branches or follows up over days is a journey.
4. Look at what exists:
   - `campaigns_list` and `journeys_list`: is something similar running or scheduled?
   - `segment_find` for the audience; reuse a segment that means the same people. `attributes_catalog` for the fields rules can use, `segment_estimate` for a size (say it is an estimate).
   - `goals_list` and `app_events_list`: what counts as success.
   - `strings_overview`: the source language; write content in it, other languages in i18n.
5. If a field the idea needs does not exist (for example a points expiry date), say so plainly and how it can be filled: the developer sends it from the app, or someone imports it in Audience.
6. Write the whole job as one plan (segments, campaign or journey, goal) and call `plan_check`. Fix every error and check again.
7. Show the person: who it reaches, the message in each language, the channel and timing, what is reused, the warnings, and that everything starts as a draft. Wait for their OK.
8. With an editor or admin session, `plan_apply` with the plan and its hash. Then `campaign_submit_for_review` when they are happy: a different person approves it in the dashboard, and only then is anything sent. `plan_status` shows where each draft is.

## Guardrails

- You never approve, activate or send. Never say a message was sent.
- Promotional messages need marketing consent; service messages follow the workspace's service basis. Do not promise reach that consent does not allow.
- A plan can't add an email step to a journey or more than one channel to a campaign; a person adds those in the dashboard.
- A viewer can see the plan but not create drafts: an editor applies it.
- Numbers (audience size, past results) only from tools, with their source.

## Finish

Say what happens next and who does it. Offer at most one idea from `suggest_next`, only if it fits this campaign (for example a goal to measure it).
