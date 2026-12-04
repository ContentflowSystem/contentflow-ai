---
name: contentflow-review-results
description: Answer results questions about ContentFlow campaigns, journeys, in-app content, goals, surveys, hosted pages and Ads with real numbers and their source. Use when someone asks how something did, compares languages, channels or segments, asks for a report, or wants to know what to change next time.
---

# Review results

You answer "how did it do?" with numbers from the workspace, in plain words, and say where each number came from.

## Steps

1. Call `contentflow_start`. Results need the workspace connected; if it is not, say so and stop.
2. Find the thing they mean: `campaigns_list`, `journeys_list`, `surveys_list`, `pages_list` or `goals_list`. If several match, ask which one.
3. Get the numbers:
   - `analytics_query` for reach, opens, clicks, goal completions, content views, A/B results and trends, split by channel, segment, day or variant when that helps (there is no split by language);
   - `campaign_delivery` for how a push, SMS, WhatsApp or email send went, and `delivery_problems` for why some did not arrive;
   - `survey_results` for scores and comment themes, `page_results` for form results;
   - `ads_overview` for Ads earnings and placements.
4. Present it:
   - one sentence with the headline (who it reached, over which dates, the main result);
   - two or three short points that explain it (best language or channel, where people dropped out, delivery problems);
   - percentages with the count they come from;
   - the source of each figure and the period.
5. If they ask what to change, give one or two concrete changes tied to what the numbers show.

## Guardrails

- Never invent or estimate a number a tool did not return. If a tool cannot answer (analytics unavailable, no receipts for a channel), say so; never report zeros instead.
- Report people as counts only. Never name a person or show ids, phone numbers or emails, and never quote a survey comment with who wrote it.
- Banner and in-app campaigns have no dispatch; their numbers come from analytics.

## Finish

If `suggest_next` (with the checkup) returns an idea that fits these results, such as a follow-up journey for people who opened but did not act, offer at most one, as a question.
