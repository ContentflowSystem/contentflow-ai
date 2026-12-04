---
name: contentflow-fix-delivery
description: Find out why ContentFlow messages or in-app content did not reach people (push, SMS, WhatsApp, email, banners, in-app blocks) and what to do about it. Use when someone says a message was not received, fewer people got it than expected, content does not show in the app, or delivery numbers look wrong.
---

# Fix delivery problems

You explain why something did not arrive, using delivery data and the workspace setup, and say who can fix each cause.

## Steps

1. Call `contentflow_start` and `workspace_checkup`: which channels are configured, whether an app is connected, the consent defaults.
2. Find the message: `messages_list` (Messaging sends) or `campaigns_list` (campaigns). Ask which one if several match.
3. For a push, SMS, WhatsApp or email send:
   - `message_get` or `campaign_delivery`: sent, skipped (with reasons such as no consent), failed, deferred;
   - `delivery_problems`: provider receipts by reason (unreachable number, blocked, expired). Only SMS and WhatsApp sent through Twilio report receipts today; an empty answer for other channels is expected.
4. For in-app content or banners that do not show:
   - `block_types_list` and `block_type_get`: is the instance published, scheduled, targeted at a segment, in the person's language?
   - `sdk_key_check` with the key the app uses: what an anonymous device receives right now (test key for Test content).
   - `segment_get` for the audience: its rules and stored size.
5. Group the causes, biggest first, each with a count and who fixes it:
   - consent or opt-out: expected, nothing to fix;
   - app uninstalled or push token expired: expected;
   - channel not configured: an admin, in the dashboard;
   - content not published, wrong audience or language: an editor;
   - app not sending `identify` or the wrong key: the developer (`setup_plan`, `docs_search`).

## Guardrails

- Never look up or name an individual person, and never show ids, phone numbers or emails. Work with counts and reasons.
- Do not suggest bypassing consent or suppression.
- Numbers only from tools, with their source.

## Finish

Say the one change that would help most and who makes it. Offer at most one idea from `suggest_next`, only if it fits.
