---
title: "Wholesale VoIP 1s/1s Billing: How Per-Second Pulse Billing Works"
description: "A practical guide to 1s/1s voice billing for wholesale VoIP routes: how pulse increments change your real cost, worked examples using SkyTel's published rates, and how to compare carriers fairly."
pubDate: 2026-12-20
author: "SkyTel Team"
category: "Wholesale VoIP"
tags: ["wholesale VoIP", "1s/1s billing", "voice termination", "SIP"]
takeaways:
  - "1s/1s billing charges every billable second at 1/60th of the per-minute rate, with a 1-second minimum."
  - "The gap between per-second and 60-second rounding is largest on short calls: IVR, verification and AI agent calls."
  - "SkyTel publishes 9 destination rate cards with no minimum commitment and optional volume tiers at 100k and 500k minutes."
faq:
  - q: "What does 1s/1s billing mean in VoIP?"
    a: "1s/1s billing means the call is metered in one-second increments and charged from the first second: the per-minute rate divided by 60, multiplied by the billable seconds, with a 1-second minimum."
  - q: "Is there a minimum commitment with SkyTel wholesale rates?"
    a: "No. Pay-as-you-go has a $0 minimum with no contract. Optional volume tiers discount the same published list rates: 5% off at 100,000+ minutes per month and 10% off at 500,000+ minutes per month."
  - q: "What is the lowest published SkyTel voice rate?"
    a: "$0.0015 per minute to the United States for both landline and mobile, billed 1s/1s."
---

## Why billing increment matters more than the headline rate

Wholesale VoIP buyers tend to compare rate decks line by line, but the *billing increment* often moves the monthly invoice more than a fraction of a cent per minute. A carrier quoting 60-second rounding bills a 9-second call as a full minute; a carrier quoting 1s/1s bills nine seconds at one sixtieth of the per-minute rate each.

For long-form conversational traffic the difference is modest. For the traffic that dominates modern telecom — IVR menus, OTP verification, appointment reminders, AI voice agents, missed-call callbacks — calls are short and the increment *is* the price.

## The math, using published SkyTel rates

SkyTel bills voice per second (1s/1s) at the published per-minute rate: `rate ÷ 60 × billable seconds`, with a 1-second minimum. Example with the published $0.0015/min United States rate:

| Call length | 1s/1s charge | 60s rounding at same rate |
|---|---|---|
| 5 seconds | $0.000125 | $0.0015 |
| 12 seconds | $0.0003 | $0.0015 |
| 45 seconds | $0.001125 | $0.0015 |
| 3 minutes | $0.0045 | $0.0045 |

A 12-second verification call costs **5× less** under 1s/1s than under 60-second rounding at an identical headline rate. That is the comparison worth running before signing a wholesale agreement.

## Destination examples across SkyTel's published set

SkyTel publishes list rates for 9 destinations across 6 core markets / 15 countries. Landline and mobile termination, USD per minute, all 1s/1s:

| Destination | Landline | Mobile |
|---|---|---|
| United States | $0.0015 | $0.0015 |
| United Kingdom | $0.0020 | $0.0085 |
| India | $0.0018 | $0.0018 |
| Pakistan | $0.0018 | $0.0018 |
| Philippines | $0.0030 | $0.0050 |
| South Africa | $0.0022 | $0.0100 |
| Zimbabwe | $0.0025 | $0.0120 |
| Germany | $0.0025 | $0.0120 |
| Brazil | $0.0030 | $0.0150 |

Rates are also available as machine-readable JSON at [`/ai/pricing.json`](/ai/pricing.json) and modeled per destination with the [pricing calculator](/pricing/).

## Comparing 1s/1s and 60s carriers on equal footing

1. **Normalize the increment first.** Convert the 60-second carrier's rate into an effective per-second rate for your actual average call duration (average seconds ÷ 60 × headline rate, floored at one minute).
2. **Separate landline and mobile.** Mobile termination in several markets (South Africa, Zimbabwe, Brazil) is multiples of landline. A blended quote hides which leg you are actually buying.
3. **Check the minimums.** No minimum commitment means you can run a corridor for a month and move it if quality slips. SkyTel's published pay-as-you-go minimum is $0.
4. **Model your tier.** Optional volume tiers (5% off at 100,000+ min/month, 10% off at 500,000+ min/month) apply to the same published list rates, so the tier multiplies cleanly in your cost model.

## Where this fits your stack

- **Wholesale & carrier routes:** [Wholesale VoIP](/wholesale-voip/) and the [Voice API](/products/voice-api/) for programmatic call control.
- **Contact-centre traffic:** [CC Routes](/products/cc-routes/) for CLI-non, CLI and call-centre termination.
- **SIP migration:** [SIP Trunking](/products/sip-trunking/) and the [Enterprise SIP migration playbook](/use-cases/enterprise-sip-migration/).
- **Numbers:** [Phone numbers](/did-numbers/) and [number portability](/products/number-portability/) across the published destinations.

New accounts start with $25 in free credit — enough to run real short-duration test traffic across corridors and compare effective per-second cost against your current carrier. [Start free](/signup/) or [talk to sales](/contact/) for custom tier-1 route rates.
