---
title: "Cloud PBX Class 5 Migration: Moving Off Legacy Softswitches Without Downtime"
description: "A step-by-step migration path from legacy Class 5 PBX/softswitch platforms to Cloud PBX and SIP trunking on SkyTel: inventory, number porting, parallel testing and cutover."
pubDate: 2026-12-24
author: "SkyTel Team"
category: "Cloud PBX"
tags: ["Cloud PBX", "Class 5", "SIP trunking", "number portability", "migration"]
takeaways:
  - "Migrate in parallel: test trunks alongside the legacy platform before touching production numbers."
  - "Port DIDs in small batches, starting with low-risk numbers, and keep the legacy platform read-only at cutover."
  - "1s/1s billing makes migration cost comparisons accurate for short business calls."
faq:
  - q: "What is a Class 5 softswitch?"
    a: "A Class 5 softswitch is the class of telecom switch that terminates subscriber lines and provides calling features such as extensions, voicemail, call forwarding and conferencing. Legacy Class 5 platforms are typically on-premise hardware approaching end of life."
  - q: "Can I keep my existing phone numbers during a Cloud PBX migration?"
    a: "Yes. Number portability lets you move existing DIDs to SkyTel while keeping the numbers. Run new trunks in parallel and port numbers in batches at cutover."
  - q: "How long does a Cloud PBX migration take?"
    a: "Most business migrations run in parallel for one to two weeks before cutover; the exact timing depends on the number of DIDs and carrier port turnaround for each country."
---

## Why migrate off a legacy Class 5 platform

A Class 5 softswitch terminates subscriber lines and provides the features users think of as "the phone system": extensions, voicemail, call forwarding, conferencing, call transfer. Many are still doing real work in 2026 on hardware that is out of support, with per-minute interconnect contracts written years ago.

The usual triggers for migration are:

- **End of life hardware** — no vendor support or spares.
- **Opaque pricing** — per-minute rates bundled with per-seat licences.
- **Feature velocity** — APIs, AI transcription, WhatsApp and voice agents cannot be layered on cleanly.
- **Multi-country operations** — one platform covering India, UK, Pakistan, Philippines, South Africa, Zimbabwe and the US without separate on-prem gear in each country.

SkyTel's [Cloud PBX](/products/cloud-pbx/) and [Class 5 calling](/products/class-5-calling/) replace the switching layer, and [SIP trunking](/products/sip-trunking/) connects existing PBX/IP phones during the transition.

## The migration path

### 1. Inventory (week 0)
- List every DID, extension, ring group, auto-attendant, voicemail box and call flow.
- Identify numbers by risk: published customer-facing numbers vs internal test numbers.
- Export call detail records for the last 90 days. Split traffic by average call duration — this tells you whether 1s/1s billing will change your effective cost.

### 2. Build the target in parallel (week 1)
- Configure SIP trunks and extensions on [Cloud PBX](/products/cloud-pbx/).
- Recreate auto-attendants and ring groups; use [number management](/products/number-provisioning/) to stage new DIDs for testing.
- Set up redundancy and [fraud protection](/products/fraud-protection/) rules before any cutover.

### 3. Test with real calls (week 1–2)
- Route internal test calls and a small percentage of inbound traffic to the new platform.
- Verify voicemail, call transfer, call waiting and caller ID.
- Compare quality and cost against the legacy platform using the same minute volume.
- Start $25 of free credit on [signup](/signup/) covers the test corridors.

### 4. Port numbers in batches (week 2+)
- Begin with low-risk DIDs; verify portability per country with [number portability](/products/number-portability/).
- Keep the legacy platform live and read-only until the last batch completes.
- Publish a customer notice window if any published number is porting.

### 5. Cutover and decommission
- Switch the remaining trunks, monitor for 72 hours, then release legacy leases and hardware.
- Export CDRs one final time for reconciliation.

## Cost comparison that survives procurement review

Legacy bills are often a single per-minute number. To compare with a 1s/1s platform, normalize both to effective cost on your real call-length mix. Using SkyTel's published rates, a 30-second call to the United States costs $0.00075 at $0.0015/min under 1s/1s; the same call under 60-second rounding costs the full $0.0015. Across thousands of short calls per day, that difference funds the migration itself.

SkyTel publishes all rates openly for 9 destinations across 6 core markets / 15 countries, with no minimum commitment and optional volume tiers (5% off at 100,000+ min/month, 10% off at 500,000+ min/month). Model your own mix with the [pricing calculator](/pricing/), or [contact sales](/contact/) for a migration plan.
