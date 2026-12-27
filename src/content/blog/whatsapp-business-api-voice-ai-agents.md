---
title: "WhatsApp Business API + Voice AI Agents: A 2026 Build Guide"
description: "How to combine official WhatsApp Business API sessions with voice AI agents: pricing categories, unified webhooks, MCP tooling, and an architecture that keeps voice and chat in one pipeline."
pubDate: 2026-12-22
author: "SkyTel Team"
category: "AI & Messaging"
tags: ["WhatsApp Business API", "voice AI agents", "MCP", "webhooks"]
takeaways:
  - "WhatsApp messaging is billed per 24-hour conversation session by category, while WhatsApp voice calls use 1s/1s per-second billing at $0.008/min."
  - "The first 1,000 user-initiated service sessions per month are free."
  - "One agent backend can handle both voice and WhatsApp through a shared webhook schema and MCP tools."
faq:
  - q: "How is WhatsApp Business API billed?"
    a: "Messaging is charged per 24-hour conversation session by Meta category: service $0.005, marketing $0.015, utility $0.010 and authentication $0.012. The first 1,000 user-initiated service sessions per month are free. WhatsApp voice calls are $0.008 per minute with 1s/1s per-second billing."
  - q: "Can a voice AI agent also send WhatsApp messages?"
    a: "Yes. With SkyTel's unified API and MCP tools, an agent can place a call, send a WhatsApp template message, and listen to both voice and WhatsApp events on a single webhook pipeline."
  - q: "Do I need to manage WhatsApp templates myself?"
    a: "Template management is part of the WhatsApp API workflow: templates are submitted and then referenced by name and language when an agent sends an outbound message."
---

## Two channels, one customer conversation

Customers expect a phone call to escalate into WhatsApp — an appointment confirmation, a payment link, a document — without repeating themselves. Building that means treating WhatsApp Business API and voice as **one conversation state machine**, not two integrations that happen to share a database.

The architecture that works in production has three layers:

1. **Channel adapters** normalise inbound events (a call answered, a WhatsApp message delivered) into one event shape.
2. **Agent runtime** holds state per customer and decides the next action.
3. **Action tools** place calls, send templates, or hand off to a human.

## Pricing: session-based messaging vs per-second voice

WhatsApp messaging is not pulse-billed. It is charged per 24-hour conversation session by Meta category:

| Category | Rate per 24h session |
|---|---|
| Service (user-initiated) | $0.005 |
| Utility | $0.010 |
| Authentication | $0.012 |
| Marketing | $0.015 |

The first **1,000 user-initiated service sessions per month are free**. WhatsApp **voice calls** are $0.008/min and use the same per-second (1s/1s) billing as the Voice API: rate ÷ 60 × billable seconds, 1-second minimum. Full details are on the [WhatsApp API product page](/products/whatsapp-api/) and the [pricing page](/pricing/).

Because voice AI calls are short, per-second billing matters: a 40-second agent call costs $0.0053 instead of the $0.008 a per-minute carrier would charge.

## Unified webhooks and MCP tooling

SkyTel exposes both channels through one developer surface:

- **REST + WebSocket** for call control and media: [Voice API](/products/voice-api/).
- **MCP server and agent skills** so an LLM agent can call tools directly: `place_call`, `send_whatsapp`, plus unified webhook subscriptions. See [Developers → MCP](/developers/mcp/) and the [AI Voice & WhatsApp Agents playbook](/use-cases/ai-voice-whatsapp-agents/).
- **Unified events:** `call.answered`, `call.completed`, `message.delivered`, each carrying `channel`, so the agent runtime branches on one field.

A minimal agent loop looks like:

```text
inbound WhatsApp message (utility)
  → runtime classifies intent
  → place_call() to confirm appointment (voice, 1s/1s)
  → call.completed webhook contains transcript summary
  → send_whatsapp() template "appointment_confirmed" (utility session)
  → human handoff if sentiment < threshold
```

## Operational checklist

- **Template approval:** submit templates before you need them; outbound agent messages must reference an approved template name and language.
- **Session windows:** service sessions are user-initiated; keep re-engagement inside utility templates where possible, marketing is 3× the price.
- **Fallback channel:** if a voice call fails, send a WhatsApp utility template with a callback link instead of retrying blindly.
- **Attribution:** record which channel started the conversation — WhatsApp-first and voice-first customers behave differently.
- **Cost guardrails:** cap agent call duration and track session categories per campaign; the free 1,000 service sessions cover early pilots.

Start with the $25 free credit on [signup](/signup/) to run a real voice + WhatsApp agent loop, or [contact sales](/contact/) if you are routing contact-centre volume through both channels.
