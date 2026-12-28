export const contentPages: Record<string, any> = {
  "voice-termination": {
    "slug": "voice-termination",
    "route": "/products/voice-termination/",
    "title": "Voice Termination",
    "category": "Voice",
    "metaDescription": "Wholesale and retail voice termination to 9 published destinations with 1s/1s billing, CLI/NCLI/CC routes and no minimum commitment.",
    "intro": "Terminate outbound calls to published destinations over SkyTel's carrier interconnects, with per-second billing and transparent list rates.",
    "workflow": [
      "Call hits SkyTel SBC",
      "LCR + QoS route selection",
      "Destination carrier handoff"
    ],
    "whatIs": "Voice Termination is the outbound leg of a call: you hand SkyTel a destination number and caller ID, and the platform selects a carrier route, enforces CLI policy, then bills connected seconds.",
    "how": [
      {
        "title": "Authenticate the trunk or API key",
        "body": "Use a SIP trunk, IP allowlist or API key. Rate limits and CPS are applied per account."
      },
      {
        "title": "Send destination and caller ID",
        "body": "SkyTel normalises the destination, checks route policy and picks a carrier using least-cost and quality scoring."
      },
      {
        "title": "Receive CDRs and webhook events",
        "body": "Call events and per-second CDRs are emitted for reconciliation and analytics."
      }
    ],
    "features": [
      {
        "title": "CLI, NCLI and CC route classes",
        "body": "Choose caller-ID presentation permitted for the corridor; presentation rules depend on destination regulation."
      },
      {
        "title": "Least-cost routing with quality scoring",
        "body": "Routes are ranked by price and recent answer-seizure ratio rather than price alone."
      },
      {
        "title": "Per-second billing",
        "body": "Connected calls bill in 1-second increments at the published per-minute rate with no monthly minimum."
      },
      {
        "title": "Fraud and CLI policy checks",
        "body": "Destination allowlists, CPS caps and CLI validation run before carrier handoff."
      }
    ],
    "specs": [
      "Published rate cards cover 9 destinations: US, UK, India, Pakistan, Germany, Brazil, Philippines, South Africa and Zimbabwe.",
      "Billing increment is 1s/1s with no minimum commitment or contract.",
      "CPS allocations are confirmed per account during onboarding.",
      "Optional volume tiers apply at 100,000+ and 500,000+ minutes/month."
    ],
    "code": {
      "title": "SIP INVITE example (voice termination)",
      "language": "sip",
      "body": "INVITE sip:+12125550100@edge.skytelservices.com SIP/2.0\r\nVia: SIP/2.0/UDP 203.0.113.10:5060;branch=z9hG4bK-1\r\nFrom: <sip:+15550100@customer.example>;tag=abc\r\nTo: <sip:+12125550100@skytelservices.com>\r\nCall-ID: term-001@customer.example\r\nCSeq: 1 INVITE\r\nP-Asserted-Identity: <sip:+15550100@customer.example>\r\nContent-Type: application/sdp\r\nContent-Length: 214\r\n\r\nv=0\r\no=- 1 1 IN IP4 203.0.113.10\r\ns=-\r\nc=IN IP4 203.0.113.10\r\nt=0 0\r\nm=audio 49170 RTP/AVP 0 8\r\na=rtpmap:0 PCMU/8000\r\na=rtpmap:8 PCMA/8000"
    },
    "related": [
      {
        "label": "CC Routes",
        "href": "/products/cc-routes/",
        "note": "High-CPS dialer termination on the same routes."
      },
      {
        "label": "Voice Origination",
        "href": "/products/voice-origination/",
        "note": "Inbound legs and DID delivery."
      },
      {
        "label": "Pricing",
        "href": "/pricing/",
        "note": "Published per-minute rates and calculator."
      }
    ],
    "faq": [
      {
        "q": "Do you support CLI and NCLI routes?",
        "a": "Yes. CLI, NCLI and CC route classes exist for supported corridors; presentation follows destination regulation."
      },
      {
        "q": "How is termination billed?",
        "a": "Connected calls bill per second (1s/1s) at the published per-minute rate, with no minimum commitment."
      },
      {
        "q": "Can I see rates before signing up?",
        "a": "Yes. Nine destinations have published list rates; other corridors are quoted by sales."
      }
    ]
  },
  "voice-origination": {
    "slug": "voice-origination",
    "route": "/products/voice-origination/",
    "title": "Voice Origination",
    "category": "Voice",
    "metaDescription": "Inbound voice origination with local DIDs, SIP delivery, webhook control and per-second billing across 15-country coverage.",
    "intro": "Receive inbound calls on SkyTel numbers and deliver them to your SIP endpoint, PBX or voice agent with webhook control.",
    "workflow": [
      "Caller dials DID",
      "SkyTel answers inbound leg",
      "SIP or webhook delivery"
    ],
    "whatIs": "Voice Origination is the inbound counterpart to termination: SkyTel routes the dialled number, answers the call on the network, and hands media or signalling to your application.",
    "how": [
      {
        "title": "Provision or port a number",
        "body": "Choose a DID in a published market, complete KYC where required and point it at a SIP URI or voice application."
      },
      {
        "title": "Configure inbound routing",
        "body": "Set failover URIs, ring timeouts, caller-ID forwarding and optional IVR or webhook triggers."
      },
      {
        "title": "Answer on your platform",
        "body": "SkyTel bridges media to your SBC, PBX or agent; inbound minutes bill at published per-minute rates."
      }
    ],
    "features": [
      {
        "title": "DID-to-SIP mapping",
        "body": "Route each number to a primary and backup SIP URI with configurable failover."
      },
      {
        "title": "Webhook-based call control",
        "body": "Trigger your app on inbound calls to play prompts, collect DTMF or hand off to an agent."
      },
      {
        "title": "Caller ID preservation",
        "body": "Present the original calling number where regulation permits."
      },
      {
        "title": "Emergency-call limits",
        "body": "Emergency calling depends on number type and jurisdiction; confirm availability before relying on it."
      }
    ],
    "specs": [
      "Number availability varies by market and type; provisioning is subject to carrier and regulatory approval.",
      "Supported codecs are confirmed with your trunk during onboarding.",
      "Inbound voice bills per second (1s/1s) at the number's destination list rate.",
      "Porting timelines depend on the losing carrier and local regulator."
    ],
    "code": {
      "title": "DID inbound routing via API",
      "language": "json",
      "body": "POST /v1/numbers/inbound-routes\r\nAuthorization: Bearer $SKYTEL_API_KEY\r\nContent-Type: application/json\r\n\r\n{\r\n  \"number\": \"+442079460100\",\r\n  \"primary\": { \"uri\": \"sip:pbx@203.0.113.20:5060\", \"timeout_s\": 20 },\r\n  \"backup\":  { \"uri\": \"sip:backup@203.0.113.21:5060\", \"timeout_s\": 15 },\r\n  \"webhook\": { \"url\": \"https://app.example/voice/inbound\", \"events\": [\"call.inbound\", \"call.answered\", \"call.ended\"] }\r\n}"
    },
    "related": [
      {
        "label": "Phone Numbers",
        "href": "/products/phone-numbers/",
        "note": "Provision local, national and toll-free numbers."
      },
      {
        "label": "Voice Termination",
        "href": "/products/voice-termination/",
        "note": "Outbound termination on the same account."
      },
      {
        "label": "SIP Trunking",
        "href": "/products/sip-trunking/",
        "note": "Connect your PBX to SkyTel."
      }
    ],
    "faq": [
      {
        "q": "Can I bring my own number?",
        "a": "Yes. Portability is supported in published markets subject to losing-carrier and regulator timelines."
      },
      {
        "q": "What if my SIP endpoint is down?",
        "a": "Inbound routes support a backup URI and timeout so calls can fail over."
      },
      {
        "q": "Is inbound billing different from outbound?",
        "a": "Both use 1s/1s billing at published per-minute rates for the number's country."
      }
    ]
  },
  "phone-numbers": {
    "slug": "phone-numbers",
    "route": "/products/phone-numbers/",
    "title": "Phone Numbers (DID & TFN)",
    "category": "Numbers",
    "metaDescription": "Provision local DIDs, national numbers and toll-free numbers in 15 countries through the dashboard or provisioning API.",
    "intro": "Get local and toll-free numbers across 15 countries with API provisioning, porting and inbound routing controls.",
    "workflow": [
      "Search inventory by country",
      "Order or port number",
      "Attach voice/messaging route"
    ],
    "whatIs": "Phone Numbers gives you programmable DIDs and toll-free numbers. Each number can attach to inbound voice, SMS or WhatsApp and be managed through the dashboard or REST API.",
    "how": [
      {
        "title": "Query available numbers",
        "body": "Search by country, area code and type; availability is confirmed against live carrier inventory."
      },
      {
        "title": "Provision with KYC",
        "body": "Order a number or submit a port request. Some markets require end-user KYC documents before activation."
      },
      {
        "title": "Attach routing",
        "body": "Assign SIP URI, voice webhooks, SMS or forwarding rules to the number."
      }
    ],
    "features": [
      {
        "title": "Local, national and toll-free types",
        "body": "Choose the number type that matches local expectations."
      },
      {
        "title": "Provisioning API",
        "body": "Order, list, update routing and release numbers from code."
      },
      {
        "title": "Porting workflow",
        "body": "Submit port requests with losing-carrier details and track status via API."
      },
      {
        "title": "Number-level controls",
        "body": "Apply per-number CPS limits, recording flags and inbound failover."
      }
    ],
    "specs": [
      "Coverage is 15 countries with 9 published rate-card destinations; wider inventory is quoted by sales.",
      "DID rental, regulatory fees and porting charges are not published \u2014 contact sales.",
      "Some countries require local address or KYC documents for activation.",
      "Released numbers may enter a cooling-off period before reuse."
    ],
    "code": {
      "title": "DID provisioning request",
      "language": "json",
      "body": "POST /v1/numbers/orders\r\nAuthorization: Bearer $SKYTEL_API_KEY\r\n{\r\n  \"country\": \"GB\",\r\n  \"type\": \"local\",\r\n  \"area_code\": \"20\",\r\n  \"quantity\": 2,\r\n  \"customer_name\": \"Acme Ltd\",\r\n  \"routing\": {\r\n    \"voice\": { \"uri\": \"sip:acme@203.0.113.30:5060\" },\r\n    \"sms\": { \"webhook\": \"https://app.example/sms/inbound\" }\r\n  },\r\n  \"kyc\": { \"document_type\": \"company_registration\", \"document_id\": \"[uploaded]\" }\r\n}"
    },
    "related": [
      {
        "label": "Toll-Free Numbers",
        "href": "/products/toll-free-numbers/",
        "note": "Toll-free provisioning and routing."
      },
      {
        "label": "Number Portability",
        "href": "/products/number-portability/",
        "note": "Move existing numbers to SkyTel."
      },
      {
        "label": "Voice Origination",
        "href": "/products/voice-origination/",
        "note": "Route inbound calls to your platform."
      }
    ],
    "faq": [
      {
        "q": "Which countries are supported?",
        "a": "Numbers are available in 15 countries; nine have published rate cards. City/area availability varies."
      },
      {
        "q": "How fast are numbers activated?",
        "a": "Instant where inventory is available and no KYC is required; KYC markets take longer."
      },
      {
        "q": "Can I port existing numbers?",
        "a": "Yes, in eligible markets subject to the losing carrier and regulator."
      }
    ]
  },
  "toll-free-numbers": {
    "slug": "toll-free-numbers",
    "route": "/products/toll-free-numbers/",
    "title": "Toll-Free Numbers (TFN)",
    "category": "Numbers",
    "metaDescription": "Provision toll-free numbers with inbound routing, SMS/voice support and number-level analytics via the SkyTel API.",
    "intro": "Give callers a free-to-contact number: provision toll-free DIDs, route calls to SIP or webhooks, and track inbound usage.",
    "workflow": [
      "Caller dials toll-free number",
      "SkyTel answers inbound leg",
      "Route to SIP, PBX or agent"
    ],
    "whatIs": "Toll-Free Numbers are a DID class where the callee pays for the inbound leg. SkyTel provisions the number, answers calls on the network and delivers them to your voice application or PBX.",
    "how": [
      {
        "title": "Pick a toll-free number",
        "body": "Select an available prefix in a supported market; toll-free prefixes and rules vary by country."
      },
      {
        "title": "Set routing and failover",
        "body": "Map the number to a primary SIP URI, IVR webhook or queue with backup failover."
      },
      {
        "title": "Monitor inbound usage",
        "body": "Pull CDRs for inbound minutes, answer rates and route quality."
      }
    ],
    "features": [
      {
        "title": "Toll-free prefixes by market",
        "body": "Available prefixes depend on country and regulator; unsupported prefixes are not offered."
      },
      {
        "title": "Inbound IVR options",
        "body": "Answer with DTMF IVR or a webhook-driven voice application."
      },
      {
        "title": "DID failover",
        "body": "Primary and backup routes keep the number reachable."
      },
      {
        "title": "SMS-enabled toll-free",
        "body": "Some numbers support application-to-person SMS; availability is confirmed per order."
      }
    ],
    "specs": [
      "Toll-free rental and inbound minute charges are not published on this page \u2014 request a quote.",
      "Not every country offers toll-free numbers; eligibility is confirmed against live inventory.",
      "Emergency calling support depends on the number's jurisdiction.",
      "Inbound minutes bill per second (1s/1s) at the applicable rate."
    ],
    "code": {
      "title": "Toll-free number order + webhook route",
      "language": "json",
      "body": "POST /v1/numbers/orders\r\n{\r\n  \"country\": \"US\",\r\n  \"type\": \"toll_free\",\r\n  \"quantity\": 1,\r\n  \"routing\": {\r\n    \"webhook\": \"https://app.example/tfn/incoming\",\r\n    \"fallback_uri\": \"sip:fallback@203.0.113.40:5060\"\r\n  }\r\n}"
    },
    "related": [
      {
        "label": "Phone Numbers",
        "href": "/products/phone-numbers/",
        "note": "Local and national DIDs."
      },
      {
        "label": "Call Forwarding",
        "href": "/products/call-forwarding/",
        "note": "Forward numbers to mobiles or desks."
      },
      {
        "label": "Cloud PBX",
        "href": "/products/cloud-pbx/",
        "note": "Answer incoming numbers in a hosted PBX."
      }
    ],
    "faq": [
      {
        "q": "Are toll-free numbers free for callers?",
        "a": "Yes, in jurisdictions where toll-free regulation applies; the account pays inbound usage and number rental."
      },
      {
        "q": "Can toll-free numbers receive SMS?",
        "a": "Some can; availability varies by country and number class."
      },
      {
        "q": "Can I port an existing toll-free number?",
        "a": "Eligibility depends on the losing carrier and regulator; submit a request and we will confirm."
      }
    ]
  },
  "call-forwarding": {
    "slug": "call-forwarding",
    "route": "/products/call-forwarding/",
    "title": "Call Forwarding",
    "category": "Voice",
    "metaDescription": "Programmable call forwarding from SkyTel numbers to any SIP or PSTN destination with failover and schedules.",
    "intro": "Forward calls arriving on a SkyTel number to a mobile, desk phone, SIP URI or another number with configurable rules.",
    "workflow": [
      "Call arrives on SkyTel DID",
      "Forwarding rule matches",
      "Destination endpoint rings"
    ],
    "whatIs": "Call Forwarding redirects inbound calls from a SkyTel number to a chosen endpoint. Rules can be unconditional, schedule-based or updated through the API.",
    "how": [
      {
        "title": "Create a forwarding rule",
        "body": "Specify the source number, destination and optional schedule window."
      },
      {
        "title": "Set failover behaviour",
        "body": "Choose what happens when the primary target is busy or unanswered: second target, voicemail or rejection."
      },
      {
        "title": "Review CDRs",
        "body": "Both legs are recorded separately. The forwarded leg bills at the published termination rate."
      }
    ],
    "features": [
      {
        "title": "Unconditional and scheduled forwarding",
        "body": "Use always-on forwarding or time-of-day rules for business hours."
      },
      {
        "title": "Multi-target failover",
        "body": "Configure primary and secondary destinations with ring timeouts."
      },
      {
        "title": "API-controlled updates",
        "body": "Change forwarding targets for on-call rotations from code."
      },
      {
        "title": "CLI options",
        "body": "Control whether the original caller ID is presented where regulation allows."
      }
    ],
    "specs": [
      "The forwarded outbound leg bills at the destination termination rate; the inbound leg bills at the number's inbound rate.",
      "Forwarding to international or mobile destinations may be restricted by account policy.",
      "Number rental and regulatory fees are not included in per-minute rates.",
      "Simultaneous fan-out to multiple destinations is not supported; use sequential failover."
    ],
    "code": {
      "title": "Update forwarding rule",
      "language": "json",
      "body": "PUT /v1/numbers/+442079460100/forwarding\r\nAuthorization: Bearer $SKYTEL_API_KEY\r\n{\r\n  \"mode\": \"scheduled\",\r\n  \"targets\": [\r\n    { \"uri\": \"sip:desk@203.0.113.50:5060\", \"timeout_s\": 18 },\r\n    { \"uri\": \"tel:+447700900123\", \"timeout_s\": 20 }\r\n  ],\r\n  \"schedule\": { \"timezone\": \"Europe/London\", \"open\": \"09:00\", \"close\": \"18:00\", \"days\": [1,2,3,4,5] }\r\n}"
    },
    "related": [
      {
        "label": "Phone Numbers",
        "href": "/products/phone-numbers/",
        "note": "Provision the source DID."
      },
      {
        "label": "Voice Origination",
        "href": "/products/voice-origination/",
        "note": "Inbound routing to SIP or webhooks."
      },
      {
        "label": "Cloud PBX",
        "href": "/products/cloud-pbx/",
        "note": "IVR and queues instead of simple forwarding."
      }
    ],
    "faq": [
      {
        "q": "Does forwarding change caller ID?",
        "a": "Original caller ID is preserved where permitted; some destinations require the forwarding number."
      },
      {
        "q": "What if the target does not answer?",
        "a": "The call follows the next configured target or timeout action."
      },
      {
        "q": "Can I forward to a mobile?",
        "a": "Yes, where termination to that destination is enabled; mobile rates apply."
      }
    ]
  },
  "cloud-pbx": {
    "slug": "cloud-pbx",
    "route": "/products/cloud-pbx/",
    "title": "Cloud PBX",
    "category": "Voice",
    "metaDescription": "Hosted Cloud PBX with IVR, call queues, voicemail-to-email, recording and SIP endpoint connectivity for teams.",
    "intro": "Run a hosted phone system for your team: IVR menus, queues, extensions, voicemail and recording without on-premise hardware.",
    "workflow": [
      "Inbound call arrives",
      "IVR or queue logic runs",
      "Agent or voicemail answers"
    ],
    "whatIs": "Cloud PBX is a hosted call-handling layer on SkyTel voice. It provides extensions, ring groups, IVR menus, queues and voicemail, and connects desk phones or softphones via SIP.",
    "how": [
      {
        "title": "Create the phone system",
        "body": "Provision a PBX instance for your account and assign inbound numbers to it."
      },
      {
        "title": "Configure IVR, queues and extensions",
        "body": "Build menus, business-hours routing and ring groups; assign extensions to users."
      },
      {
        "title": "Register endpoints",
        "body": "Connect SIP desk phones, softphones or Teams via a SkyTel SIP trunk."
      }
    ],
    "features": [
      {
        "title": "Visual IVR and business hours",
        "body": "Route callers by menu choice, time of day and holiday schedule."
      },
      {
        "title": "Queues and ring groups",
        "body": "Distribute calls to available agents; queue announcements are configurable."
      },
      {
        "title": "Voicemail and recording",
        "body": "Enable voicemail-to-email and recording per extension, subject to consent rules."
      },
      {
        "title": "SIP endpoint interoperability",
        "body": "Use standard SIP credentials; vendor interop is tested during onboarding."
      }
    ],
    "specs": [
      "Cloud PBX licence fees are not published \u2014 contact sales for a quote.",
      "Voice minutes bill per second (1s/1s) at published destination rates.",
      "Recording and transcription availability depends on consent notices required in your jurisdiction.",
      "Emergency calling requires a registered address per endpoint and is not available in every market."
    ],
    "code": {
      "title": "Create PBX extension via API",
      "language": "json",
      "body": "POST /v1/pbx/extensions\r\nAuthorization: Bearer $SKYTEL_API_KEY\r\n{\r\n  \"display_name\": \"Support Desk 1\",\r\n  \"extension\": \"101\",\r\n  \"sip_password\": \"[generated]\",\r\n  \"voicemail\": { \"enabled\": true, \"email\": \"support@acme.example\" },\r\n  \"recording\": { \"enabled\": false },\r\n  \"caller_id\": { \"number\": \"+442079460100\", \"presentation\": \"allowed\" }\r\n}"
    },
    "related": [
      {
        "label": "Enterprise Voice",
        "href": "/products/enterprise-voice/",
        "note": "Full cloud PBX product overview."
      },
      {
        "label": "SIP Trunking",
        "href": "/products/sip-trunking/",
        "note": "Connect an existing PBX or Teams."
      },
      {
        "label": "Call Forwarding",
        "href": "/products/call-forwarding/",
        "note": "Simple forwarding without a full PBX."
      }
    ],
    "faq": [
      {
        "q": "Do I need special hardware?",
        "a": "No. Use SIP desk phones or softphones, or keep your PBX and connect over SIP trunking."
      },
      {
        "q": "Is call recording included?",
        "a": "Recording is optional and must be enabled per extension with appropriate consent notices."
      },
      {
        "q": "Can I use my own numbers?",
        "a": "Yes. Assign SkyTel numbers or port existing numbers to the PBX."
      }
    ]
  },
  "class-5-calling": {
    "slug": "class-5-calling",
    "route": "/products/class-5-calling/",
    "title": "Class 5 Calling",
    "category": "Voice",
    "metaDescription": "Class 5 softswitch calling features: hosted subscriber lines, call waiting, transfer, conferencing and routing.",
    "intro": "Class 5 calling delivers hosted subscriber features \u2014 call waiting, transfer, conference, voicemail and routing \u2014 for operators and service providers.",
    "workflow": [
      "Subscriber line registers",
      "Class 5 feature logic applies",
      "Call connects or routes"
    ],
    "whatIs": "Class 5 calling is the hosted subscriber feature set traditionally provided by a local exchange: per-line features, numbering and routing for residential or business subscribers through SIP and API.",
    "how": [
      {
        "title": "Create subscriber lines",
        "body": "Provision lines and assign numbers, features and outbound permissions."
      },
      {
        "title": "Enable calling features",
        "body": "Turn on call waiting, transfer, three-way conference, barring and voicemail per line."
      },
      {
        "title": "Route outbound traffic",
        "body": "Terminate calls through SkyTel voice routes at published per-second rates."
      }
    ],
    "features": [
      {
        "title": "Hosted subscriber features",
        "body": "Call waiting, transfer, hold, conference, caller ID and voicemail per line."
      },
      {
        "title": "Line and number management",
        "body": "Assign DIDs, manage status and bulk-provision subscribers via API."
      },
      {
        "title": "Outbound permissions",
        "body": "Block premium, international or specific prefixes per subscriber."
      },
      {
        "title": "Operator-grade routing",
        "body": "Use the same termination fabric as wholesale voice, billed 1s/1s."
      }
    ],
    "specs": [
      "Class 5 platform or per-line fees are not published \u2014 contact sales for a quote.",
      "Outbound voice usage bills per second at destination list rates.",
      "Feature availability may vary by trunking protocol (SIP or PRI gateway).",
      "Emergency calling requires address registration per subscriber line."
    ],
    "code": {
      "title": "Provision a Class 5 subscriber line",
      "language": "json",
      "body": "POST /v1/class5/subscribers\r\nAuthorization: Bearer $SKYTEL_API_KEY\r\n{\r\n  \"account_id\": \"acme-residential\",\r\n  \"number\": \"+441134960100\",\r\n  \"features\": { \"call_waiting\": true, \"call_transfer\": true, \"voicemail\": true, \"call_barring\": [\"premium\"] },\r\n  \"outbound\": { \"allowed\": true, \"cps_limit\": 5 }\r\n}"
    },
    "related": [
      {
        "label": "Cloud PBX",
        "href": "/products/cloud-pbx/",
        "note": "Business-focused hosted PBX."
      },
      {
        "label": "Voice Termination",
        "href": "/products/voice-termination/",
        "note": "Outbound termination rates."
      },
      {
        "label": "Wholesale Voice",
        "href": "/products/wholesale-voice/",
        "note": "Wholesale termination for operators."
      }
    ],
    "faq": [
      {
        "q": "Who is Class 5 calling for?",
        "a": "Operators, ISPs and service providers hosting subscriber lines, or businesses replacing legacy PBX features."
      },
      {
        "q": "Does it include voicemail and call waiting?",
        "a": "Yes, per-line features include voicemail, call waiting, transfer and three-way calling subject to configuration."
      },
      {
        "q": "Can I block outbound calls?",
        "a": "Yes. Per-line barring can restrict international, premium or custom prefixes."
      }
    ]
  },
  "sip-trunking": {
    "slug": "sip-trunking",
    "route": "/products/sip-trunking/",
    "title": "SIP Trunking",
    "category": "Voice",
    "metaDescription": "Elastic SIP trunks with Microsoft Teams Direct Routing, emergency-call limits and number porting.",
    "intro": "Connect any PBX to SkyTel with elastic SIP channels, local DIDs and optional Teams Direct Routing.",
    "workflow": [
      "Register PBX or SBC",
      "Authenticate SIP trunk",
      "Send and receive calls"
    ],
    "whatIs": "SIP Trunking links your PBX, SBC or Microsoft Teams environment to SkyTel's voice network using standard SIP and RTP, with elastic channel capacity and published per-second rates.",
    "how": [
      {
        "title": "Create a trunk and credentials",
        "body": "Create a trunk in the dashboard, set SIP credentials or IP allowlist, and choose codecs."
      },
      {
        "title": "Configure PBX or Teams",
        "body": "Point your PBX/SBC at the SkyTel edge and map numbers. Teams uses the certified Direct Routing profile."
      },
      {
        "title": "Scale channels and monitor",
        "body": "Increase channel limits as concurrency grows; CDRs and SIP trace events aid troubleshooting."
      }
    ],
    "features": [
      {
        "title": "Elastic channel capacity",
        "body": "Channel limits scale with account approval; CPS and concurrent caps are confirmed during onboarding."
      },
      {
        "title": "Teams Direct Routing",
        "body": "Certified configuration for Microsoft Teams with media bypass where supported."
      },
      {
        "title": "Number porting and DIDs",
        "body": "Attach SkyTel numbers or port existing numbers to the trunk."
      },
      {
        "title": "SIP security",
        "body": "TLS and IP allowlisting are available; credential and source-IP checks protect the trunk."
      }
    ],
    "specs": [
      "Codec support typically includes PCMU, PCMA, G.722 and Opus; exact SDP compatibility is confirmed per endpoint.",
      "Emergency calling depends on registered address and market; confirm coverage before relying on it.",
      "Voice usage bills per second (1s/1s) at published rates with no minimum commitment.",
      "Failover requires a secondary trunk or edge configurable with support."
    ],
    "code": {
      "title": "SIP trunk REGISTER and INVITE",
      "language": "sip",
      "body": "REGISTER sip:edge.skytelservices.com SIP/2.0\r\nFrom: <sip:acme-trunk@edge.skytelservices.com>;tag=r1\r\nTo: <sip:acme-trunk@edge.skytelservices.com>\r\nCall-ID: reg-001@203.0.113.60\r\nCSeq: 1 REGISTER\r\nContact: <sip:acme-trunk@203.0.113.60:5060>\r\nExpires: 3600\r\nContent-Length: 0\r\n\r\n---\r\nINVITE sip:+442079460100@edge.skytelservices.com SIP/2.0\r\nFrom: <sip:+12125550100@acme.example>;tag=s1\r\nTo: <sip:+442079460100@skytelservices.com>\r\nCall-ID: trunk-call-002@acme.example\r\nCSeq: 1 INVITE\r\nContent-Type: application/sdp"
    },
    "related": [
      {
        "label": "Enterprise Voice",
        "href": "/products/enterprise-voice/",
        "note": "Hosted PBX if you do not have one."
      },
      {
        "label": "Phone Numbers",
        "href": "/products/phone-numbers/",
        "note": "DIDs to attach to the trunk."
      },
      {
        "label": "Voice Termination",
        "href": "/products/voice-termination/",
        "note": "Per-minute outbound rates."
      }
    ],
    "faq": [
      {
        "q": "Which PBXs are supported?",
        "a": "Any standards-compliant SIP PBX or SBC should interoperate; common deployments include FreePBX, Asterisk, 3CX, Grandstream and Teams."
      },
      {
        "q": "Do you support Teams Direct Routing?",
        "a": "Yes, subject to certified SBC configuration and tenant setup confirmed during onboarding."
      },
      {
        "q": "How many channels can I have?",
        "a": "Channel and CPS limits are set per account and can be raised for approved high-volume traffic."
      }
    ]
  },
  "call-transfer": {
    "slug": "call-transfer",
    "route": "/products/call-transfer/",
    "title": "Call Transfer",
    "category": "Voice",
    "metaDescription": "Programmable blind and attended call transfers with SIP REFER, webhook control and per-leg CDR billing.",
    "intro": "Move live calls between agents or endpoints with blind or attended transfer, controlled by DTMF, API or SIP REFER.",
    "workflow": [
      "Call in progress",
      "Transfer triggered",
      "Leg reconnects to target"
    ],
    "whatIs": "Call Transfer moves an active call from one endpoint to another. SkyTel supports SIP REFER, DTMF sequences and API-triggered transfers for voice applications and call centers.",
    "how": [
      {
        "title": "Choose a transfer type",
        "body": "Blind transfer hands the call directly to the target; attended transfer consults the target before connecting."
      },
      {
        "title": "Trigger from SIP or API",
        "body": "Use SIP REFER, a DTMF digit or the calls API to initiate the transfer."
      },
      {
        "title": "Track both legs",
        "body": "Original and transferred legs produce separate CDRs so billing and analytics stay accurate."
      }
    ],
    "features": [
      {
        "title": "Blind and attended transfer",
        "body": "Support warm consultation and direct handoff depending on endpoint REFER support."
      },
      {
        "title": "DTMF-triggered transfers",
        "body": "Define digit sequences to move calls to queues, extensions or external numbers."
      },
      {
        "title": "Webhook visibility",
        "body": "Receive call.transferred and call.ended events with leg identifiers."
      },
      {
        "title": "Failover on failed transfer",
        "body": "Return the caller to a fallback destination if the target rejects the transfer."
      }
    ],
    "specs": [
      "Transfer targets can be internal extensions, SIP URIs or PSTN numbers where termination is allowed.",
      "Each connected leg bills at its destination rate; see pricing for details.",
      "Attended transfer depends on the capabilities of your SIP endpoint or SBC.",
      "Transfer of a call to emergency services is not supported."
    ],
    "code": {
      "title": "Attended call transfer via API",
      "language": "json",
      "body": "POST /v1/calls/call_7f3a/transfer\r\nAuthorization: Bearer $SKYTEL_API_KEY\r\n{\r\n  \"type\": \"attended\",\r\n  \"target\": \"sip:agent2@203.0.113.70:5060\",\r\n  \"timeout_s\": 25,\r\n  \"on_failure\": \"resume_original\",\r\n  \"webhook\": { \"url\": \"https://app.example/voice/transfer-events\" }\r\n}"
    },
    "related": [
      {
        "label": "Voice API",
        "href": "/products/voice-api/",
        "note": "Full call-control API."
      },
      {
        "label": "Cloud PBX",
        "href": "/products/cloud-pbx/",
        "note": "Hosted queues and extensions."
      },
      {
        "label": "CC Routes",
        "href": "/products/cc-routes/",
        "note": "Dialer and contact-center termination."
      }
    ],
    "faq": [
      {
        "q": "Blind vs attended transfer?",
        "a": "Blind connects the caller directly to the target. Attended lets the transferring party speak to the target first."
      },
      {
        "q": "Will the transfer create another charge?",
        "a": "Yes. Each connected call leg is billed separately at its destination rate."
      },
      {
        "q": "Can I transfer to a mobile number?",
        "a": "Yes, where outbound termination to that destination is enabled on your account."
      }
    ]
  },
  "call-analytics": {
    "slug": "call-analytics",
    "route": "/products/call-analytics/",
    "title": "Call Analytics",
    "category": "Voice",
    "metaDescription": "Call detail records, answer-seizure metrics and webhook event streams for voice traffic analytics and reconciliation.",
    "intro": "Measure answer rates, call durations and route quality from CDRs and real-time call events.",
    "workflow": [
      "Calls traverse network",
      "CDRs and events generated",
      "Query API or warehouse"
    ],
    "whatIs": "Call Analytics exposes CDRs, call lifecycle events and routing metrics so you can reconcile billing and diagnose answer rates by destination, carrier or time of day.",
    "how": [
      {
        "title": "Stream or pull CDRs",
        "body": "Use the REST API for batched CDRs or webhooks for near-real-time call events."
      },
      {
        "title": "Join against your data",
        "body": "Match calls with your own IDs, agents or campaigns using the customer reference field."
      },
      {
        "title": "Review routing quality",
        "body": "Compare answer-seizure ratios, PDD and hangup causes across destinations and carriers."
      }
    ],
    "features": [
      {
        "title": "CDR fields",
        "body": "Call ID, timestamps, billable seconds, destination, CLI, route class, hangup cause and billed amount."
      },
      {
        "title": "Webhook event delivery",
        "body": "Call lifecycle events with retries and signed payloads; endpoint status is visible in the dashboard."
      },
      {
        "title": "Export-friendly APIs",
        "body": "Paginated CDR endpoints for scheduled pulls into your warehouse."
      },
      {
        "title": "Routing diagnostics",
        "body": "Compare route performance across carriers by destination and time window."
      }
    ],
    "specs": [
      "CDR retention period and export limits are confirmed per account; do not assume indefinite retention.",
      "Webhook retries are best-effort with backoff; reconcile via CDR pulls.",
      "Analytics covers SkyTel-originated and terminated legs only; on-net media analytics are limited.",
      "Billed amounts are derived from rated CDRs and may differ slightly from invoice rounding."
    ],
    "code": {
      "title": "Fetch CDRs for a date range",
      "language": "http",
      "body": "GET /v1/cdrs?from=2026-01-01T00:00:00Z&to=2026-01-02T00:00:00Z&limit=100\r\nAuthorization: Bearer $SKYTEL_API_KEY\r\n\r\n200 OK\r\n{\r\n  \"data\": [\r\n    {\r\n      \"call_id\": \"call_7f3a\",\r\n      \"direction\": \"outbound\",\r\n      \"from\": \"+15550100\",\r\n      \"to\": \"+442079460100\",\r\n      \"started_at\": \"2026-01-01T10:12:03Z\",\r\n      \"billable_seconds\": 47,\r\n      \"rate_per_min\": 0.0020,\r\n      \"amount_usd\": 0.00157,\r\n      \"route_class\": \"CLI\"\r\n    }\r\n  ],\r\n  \"next_cursor\": \"[opaque]\"\r\n}"
    },
    "related": [
      {
        "label": "Voice API",
        "href": "/products/voice-api/",
        "note": "Generate events from programmable calls."
      },
      {
        "label": "CC Routes",
        "href": "/products/cc-routes/",
        "note": "High-volume dialer CDRs."
      },
      {
        "label": "Pricing",
        "href": "/pricing/",
        "note": "Published rates used for rating."
      }
    ],
    "faq": [
      {
        "q": "Can I receive events in real time?",
        "a": "Yes, via webhooks for call lifecycle events. Batched CDRs are available through the REST API."
      },
      {
        "q": "How long are CDRs retained?",
        "a": "Retention depends on your account agreement; confirm during onboarding."
      },
      {
        "q": "Can I get CDRs for specific routes?",
        "a": "Yes. Filter by direction, destination, route class or customer reference where supported."
      }
    ]
  },
  "call-waiting": {
    "slug": "call-waiting",
    "route": "/products/call-waiting/",
    "title": "Call Waiting",
    "category": "Voice",
    "metaDescription": "Call waiting for hosted lines and voice applications, with toggle control and caller notification via SIP or API.",
    "intro": "Alert a busy subscriber to a second caller and let them accept or reject over SIP or DTMF.",
    "workflow": [
      "First call active",
      "Second call arrives",
      "Subscriber alerted"
    ],
    "whatIs": "Call Waiting is a hosted line feature that notifies a busy subscriber of a second incoming call. The subscriber can accept, reject or forward the new call depending on configuration.",
    "how": [
      {
        "title": "Enable per line or extension",
        "body": "Turn call waiting on for Cloud PBX extensions or Class 5 subscriber lines."
      },
      {
        "title": "Handle the second call",
        "body": "Accept via SIP/DTMF or reject so the new call follows busy handling."
      },
      {
        "title": "Log outcomes",
        "body": "Both call attempts appear in CDRs with hold/accept outcomes where available."
      }
    ],
    "features": [
      {
        "title": "Per-line toggle",
        "body": "Enable or disable call waiting per subscriber or extension via dashboard or API."
      },
      {
        "title": "Busy handling",
        "body": "Define whether rejected waiting calls go to voicemail, another queue or busy tone."
      },
      {
        "title": "SIP and DTMF control",
        "body": "Works with standard SIP endpoints that support call waiting indications."
      },
      {
        "title": "CDR visibility",
        "body": "Outcome records distinguish answered waiting calls from rejected attempts."
      }
    ],
    "specs": [
      "Feature availability depends on endpoint call-waiting support; some SIP phones require manual configuration.",
      "Call waiting is not supported on channels that do not carry media through SkyTel.",
      "Emergency calls always pre-empt normal call-waiting behaviour.",
      "Billing follows the same per-second (1s/1s) rules as other voice legs."
    ],
    "code": {
      "title": "Toggle call waiting on a line",
      "language": "json",
      "body": "PATCH /v1/pbx/extensions/101/features\r\nAuthorization: Bearer $SKYTEL_API_KEY\r\n{\r\n  \"call_waiting\": {\r\n    \"enabled\": true,\r\n    \"reject_action\": \"voicemail\",\r\n    \"alert_dtmf\": \"*5\"\r\n  }\r\n}"
    },
    "related": [
      {
        "label": "Cloud PBX",
        "href": "/products/cloud-pbx/",
        "note": "Hosted PBX where call waiting is enabled."
      },
      {
        "label": "Class 5 Calling",
        "href": "/products/class-5-calling/",
        "note": "Subscriber line feature set."
      },
      {
        "label": "Voicemail",
        "href": "/products/voicemail/",
        "note": "Fallback when waiting calls are rejected."
      }
    ],
    "faq": [
      {
        "q": "Is call waiting enabled by default?",
        "a": "It is configured per extension or subscriber line and can be toggled through the dashboard or API."
      },
      {
        "q": "What happens to the second caller if ignored?",
        "a": "The configured reject action applies \u2014 typically voicemail, queue or busy."
      },
      {
        "q": "Does it work with SIP phones?",
        "a": "Yes, if the phone supports call waiting indications; some devices need a feature code configured."
      }
    ]
  },
  "voicemail": {
    "slug": "voicemail",
    "route": "/products/voicemail/",
    "title": "Voicemail",
    "category": "Voice",
    "metaDescription": "Voicemail with voicemail-to-email, optional transcription add-on and webhook notifications for hosted lines.",
    "intro": "Give every extension a voicemail box with email delivery and optional transcription.",
    "workflow": [
      "Call unanswered",
      "Voicemail greeting plays",
      "Message stored and emailed"
    ],
    "whatIs": "Voicemail answers calls that are not picked up and stores a voice message. SkyTel can deliver the recording by email and emit a webhook when a message arrives.",
    "how": [
      {
        "title": "Configure the mailbox",
        "body": "Set a greeting, PIN policy and notification email per extension or number."
      },
      {
        "title": "Route unanswered calls",
        "body": "Use ring timeouts or busy handling to send calls to voicemail."
      },
      {
        "title": "Receive notifications",
        "body": "Messages are stored for retrieval and can be emailed or delivered via webhook with metadata."
      }
    ],
    "features": [
      {
        "title": "Voicemail-to-email",
        "body": "Send recordings to a configured address; attachment expiry depends on retention settings."
      },
      {
        "title": "Webhook notification",
        "body": "Trigger automations when a message is left, including caller number and duration."
      },
      {
        "title": "PIN-protected retrieval",
        "body": "Access messages by phone with a PIN or through the dashboard."
      },
      {
        "title": "Storage retention",
        "body": "Message retention period is configurable; confirm limits for your plan."
      }
    ],
    "specs": [
      "Voicemail transcription is an optional add-on and is not included in base voice rates.",
      "Storage limits and attachment expiry are confirmed per plan.",
      "Voicemail is not an emergency or monitored service; do not use it for life-safety calls.",
      "Recording laws may require a greeting notice in two-party consent jurisdictions."
    ],
    "code": {
      "title": "Voicemail webhook payload",
      "language": "json",
      "body": "POST https://app.example/webhooks/voicemail\r\n{\r\n  \"event\": \"voicemail.created\",\r\n  \"mailbox\": \"101\",\r\n  \"caller\": \"+15550100\",\r\n  \"received_at\": \"2026-01-01T10:15:22Z\",\r\n  \"duration_s\": 34,\r\n  \"recording_url\": \"https://api.skytelservices.com/v1/recordings/[id]\",\r\n  \"transcript_status\": \"not_requested\"\r\n}"
    },
    "related": [
      {
        "label": "Call Waiting",
        "href": "/products/call-waiting/",
        "note": "Handle a second caller."
      },
      {
        "label": "Cloud PBX",
        "href": "/products/cloud-pbx/",
        "note": "Extensions with voicemail boxes."
      },
      {
        "label": "Call Forwarding",
        "href": "/products/call-forwarding/",
        "note": "Forward calls instead of taking messages."
      }
    ],
    "faq": [
      {
        "q": "Is voicemail transcription included?",
        "a": "No. Transcription is an optional add-on; base voicemail stores the recording and can email it."
      },
      {
        "q": "Can I get voicemail by email?",
        "a": "Yes. Configure a notification address per mailbox."
      },
      {
        "q": "How long are messages stored?",
        "a": "Storage retention depends on your plan and is confirmed during onboarding."
      }
    ]
  },
  "number-management": {
    "slug": "number-management",
    "route": "/products/number-management/",
    "title": "Number Management",
    "category": "Numbers",
    "metaDescription": "Manage DID inventory, routing, labels and lifecycle for SkyTel numbers through dashboard and API.",
    "intro": "Search, assign, label and audit phone numbers across your account from one inventory view.",
    "workflow": [
      "Query number inventory",
      "Assign routing and labels",
      "Audit and release"
    ],
    "whatIs": "Number Management is the control plane for your SkyTel number inventory: search, filter, assign to projects, change routing and release numbers you no longer need.",
    "how": [
      {
        "title": "Search and filter inventory",
        "body": "List numbers by country, status, project label or route type."
      },
      {
        "title": "Assign ownership and routing",
        "body": "Attach numbers to sub-accounts, update voice/SMS routing and set per-number CPS."
      },
      {
        "title": "Track lifecycle",
        "body": "View activation, porting and release status with timestamps for audits."
      }
    ],
    "features": [
      {
        "title": "Inventory search API",
        "body": "Paginated listing with filters for country, type, status and label."
      },
      {
        "title": "Bulk updates",
        "body": "Apply labels, routing or webhook URLs to multiple numbers via batch endpoints."
      },
      {
        "title": "Lifecycle audit trail",
        "body": "Track provisioning, porting and release events for each number."
      },
      {
        "title": "Sub-account assignment",
        "body": "Move numbers between projects or customer sub-accounts where supported."
      }
    ],
    "specs": [
      "Number availability is subject to carrier inventory and KYC requirements.",
      "Released numbers may be quarantined before they can be reassigned.",
      "Bulk operations have request-size limits and are rate-limited; batch sizes are documented per endpoint.",
      "Number rental and regulatory fees are not published on this page."
    ],
    "code": {
      "title": "List and filter account numbers",
      "language": "http",
      "body": "GET /v1/numbers?country=GB&status=active&label=campaign-a&limit=50\r\nAuthorization: Bearer $SKYTEL_API_KEY\r\n\r\n200 OK\r\n{\r\n  \"data\": [\r\n    { \"number\": \"+442079460100\", \"type\": \"local\", \"status\": \"active\", \"label\": \"campaign-a\", \"routing\": \"sip:acme@203.0.113.30:5060\" }\r\n  ],\r\n  \"next_cursor\": null\r\n}"
    },
    "related": [
      {
        "label": "Phone Numbers",
        "href": "/products/phone-numbers/",
        "note": "Order new DIDs and TFNs."
      },
      {
        "label": "Number Portability",
        "href": "/products/number-portability/",
        "note": "Port existing numbers."
      },
      {
        "label": "Number Provisioning",
        "href": "/products/number-provisioning/",
        "note": "Automate ordering from code."
      }
    ],
    "faq": [
      {
        "q": "Can I move a number between sub-accounts?",
        "a": "Where sub-accounts are configured, number assignment can be changed through the API or dashboard."
      },
      {
        "q": "What happens when I release a number?",
        "a": "The number is disconnected and may enter a quarantine period before reuse."
      },
      {
        "q": "Can I bulk-update routing?",
        "a": "Yes. Batch endpoints support bulk routing and label updates subject to rate limits."
      }
    ]
  },
  "number-portability": {
    "slug": "number-portability",
    "route": "/products/number-portability/",
    "title": "Number Portability",
    "category": "Numbers",
    "metaDescription": "Port existing phone numbers to SkyTel with port-request tracking and market-specific requirement checks.",
    "intro": "Bring your existing numbers to SkyTel: submit a port request, track status and keep service continuity.",
    "workflow": [
      "Submit port request",
      "Losing carrier notified",
      "Cutover scheduled"
    ],
    "whatIs": "Number Portability moves numbers from another carrier to SkyTel. The workflow collects losing-carrier details, validates local requirements and tracks the request until activation.",
    "how": [
      {
        "title": "Prepare the port request",
        "body": "Collect numbers, losing-carrier account details and authorised contact. Some markets require address or KYC."
      },
      {
        "title": "Track status",
        "body": "Monitor port states via API/webhook from submitted to scheduled and activated."
      },
      {
        "title": "Schedule cutover",
        "body": "Coordinate the activation window with your losing carrier to minimise downtime."
      }
    ],
    "features": [
      {
        "title": "Port request API",
        "body": "Create and query port requests programmatically with status history."
      },
      {
        "title": "Market-specific requirements",
        "body": "Validation for address, identification and authorisation varies by country."
      },
      {
        "title": "Status webhooks",
        "body": "Receive events when a port is submitted, rejected, scheduled or completed."
      },
      {
        "title": "Post-port routing",
        "body": "Attach routing to the number as soon as the port activates."
      }
    ],
    "specs": [
      "Porting timelines depend on the losing carrier and regulator and are not guaranteed.",
      "Not all number types or countries support porting; eligibility is checked per request.",
      "Rejected ports may require corrected authorisation or address documentation.",
      "Service may be interrupted during cutover if both carriers are not coordinated."
    ],
    "code": {
      "title": "Create a port request",
      "language": "json",
      "body": "POST /v1/ports\r\nAuthorization: Bearer $SKYTEL_API_KEY\r\n{\r\n  \"numbers\": [\"+442079460100\"],\r\n  \"losing_carrier\": \"[carrier name]\",\r\n  \"account_number\": \"[customer account]\",\r\n  \"authorised_contact\": { \"name\": \"Jane Smith\", \"email\": \"jane@acme.example\" },\r\n  \"address\": { \"country\": \"GB\", \"postcode\": \"[postcode]\" },\r\n  \"desired_cutover\": \"2026-02-10T09:00:00Z\"\r\n}"
    },
    "related": [
      {
        "label": "Phone Numbers",
        "href": "/products/phone-numbers/",
        "note": "Provision new numbers."
      },
      {
        "label": "Number Management",
        "href": "/products/number-management/",
        "note": "Manage inventory after porting."
      },
      {
        "label": "Voice Origination",
        "href": "/products/voice-origination/",
        "note": "Route inbound calls on ported numbers."
      }
    ],
    "faq": [
      {
        "q": "How long does porting take?",
        "a": "It depends on the losing carrier and regulator; some ports complete in days, others take weeks. Track status via API."
      },
      {
        "q": "Can I port toll-free numbers?",
        "a": "Toll-free porting is available in some markets; eligibility depends on the number class and country."
      },
      {
        "q": "What if my port is rejected?",
        "a": "You receive a rejection reason; correct the data and resubmit, or contact support."
      }
    ]
  },
  "number-provisioning": {
    "slug": "number-provisioning",
    "route": "/products/number-provisioning/",
    "title": "Number Provisioning API",
    "category": "Numbers",
    "metaDescription": "Automate DID/TFN ordering, KYC submission and number activation with the SkyTel provisioning API.",
    "intro": "Order numbers from code with inventory search, order status and automatic routing attachment.",
    "workflow": [
      "Search inventory",
      "Submit order with routing",
      "Poll order status"
    ],
    "whatIs": "Number Provisioning API lets you search live inventory and order numbers without manual steps, including KYC fields and routing configuration in the same request.",
    "how": [
      {
        "title": "Search inventory by country",
        "body": "Filter by country, area code and number type to find available numbers."
      },
      {
        "title": "Submit an order",
        "body": "Include quantity, routing target and KYC fields where required."
      },
      {
        "title": "Poll or receive status",
        "body": "Query order status or receive webhooks when numbers activate."
      }
    ],
    "features": [
      {
        "title": "Inventory search",
        "body": "Live carrier inventory lookup with country, type and area-code filters."
      },
      {
        "title": "Idempotent orders",
        "body": "Supply a client reference to avoid duplicate orders on retry."
      },
      {
        "title": "KYC attachment flow",
        "body": "Upload required documents and track review status per market."
      },
      {
        "title": "Automatic routing",
        "body": "Attach SIP URI or webhook routing at order time so numbers work on activation."
      }
    ],
    "specs": [
      "Inventory and pricing vary by market; some numbers require manual carrier approval.",
      "Order endpoints are rate-limited; batch sizes are documented per endpoint.",
      "KYC review can delay activation in regulated markets.",
      "The provisioning API does not bypass local telecom registration requirements."
    ],
    "code": {
      "title": "Search inventory and order a number",
      "language": "code",
      "body": "# 1. Search live inventory\ncurl -sG https://api.skytelservices.com/v1/numbers/inventory \\\n  -H \"Authorization: Bearer $SKYTEL_API_KEY\" \\\n  --data-urlencode \"country=PH\" --data-urlencode \"type=local\" --data-urlencode \"prefix=2\"\n\n# 2. Order one number and attach routing\ncurl -s https://api.skytelservices.com/v1/numbers/orders \\\n  -H \"Authorization: Bearer $SKYTEL_API_KEY\" \\\n  -H \"content-type: application/json\" \\\n  -d '{\"country\":\"PH\",\"type\":\"local\",\"quantity\":1,\"routing\":{\"uri\":\"sip:pbx@203.0.113.80:5060\"},\"client_ref\":\"order-2026-001\"}'"
    },
    "related": [
      {
        "label": "Phone Numbers",
        "href": "/products/phone-numbers/",
        "note": "Product overview and number types."
      },
      {
        "label": "Number Management",
        "href": "/products/number-management/",
        "note": "Manage active inventory."
      },
      {
        "label": "Number Portability",
        "href": "/products/number-portability/",
        "note": "Port existing numbers via API."
      }
    ],
    "faq": [
      {
        "q": "Can I order numbers in bulk?",
        "a": "Yes, up to documented per-request limits; larger orders should be split or coordinated with sales."
      },
      {
        "q": "What if a number becomes unavailable?",
        "a": "Inventory is live at search time but not reserved; the order response confirms allocation."
      },
      {
        "q": "Do I need KYC?",
        "a": "Some markets require it. Orders there stay pending until documents are approved."
      }
    ]
  },
  "multi-user-calling": {
    "slug": "multi-user-calling",
    "route": "/products/multi-user-calling/",
    "title": "Multi-User Calling",
    "category": "Voice",
    "metaDescription": "Multi-user voice calling with shared numbers, ring groups, presence and per-user permissions.",
    "intro": "Give teams shared numbers and controlled outbound calling with ring groups and per-user limits.",
    "workflow": [
      "Call arrives on shared DID",
      "Ring group selects users",
      "User answers anywhere"
    ],
    "whatIs": "Multi-User Calling lets several users share numbers and calling permissions: inbound calls ring groups or specific users, while outbound calls use assigned caller IDs and per-user limits.",
    "how": [
      {
        "title": "Create users and groups",
        "body": "Add members, assign extensions and define ring-group order."
      },
      {
        "title": "Share numbers and caller IDs",
        "body": "Map numbers to groups; choose which caller IDs each group may present."
      },
      {
        "title": "Apply calling limits",
        "body": "Set per-user outbound permissions and CPS limits."
      }
    ],
    "features": [
      {
        "title": "Ring groups",
        "body": "Choose sequential or simultaneous ringing with per-user timeouts."
      },
      {
        "title": "Shared caller ID pools",
        "body": "Assign approved CLI sets to teams; unauthorised numbers are rejected."
      },
      {
        "title": "Presence and status",
        "body": "See which users are available or busy for routing decisions."
      },
      {
        "title": "Per-user permissions",
        "body": "Restrict destinations or PIN codes for specific users."
      }
    ],
    "specs": [
      "Simultaneous ring fan-out is limited by your channel capacity.",
      "Caller-ID presentation rules depend on destination regulation.",
      "Per-user licence and feature fees are not published \u2014 contact sales.",
      "Outbound usage bills per second (1s/1s) at destination rates."
    ],
    "code": {
      "title": "Create a ring group",
      "language": "json",
      "body": "POST /v1/pbx/ring-groups\r\nAuthorization: Bearer $SKYTEL_API_KEY\r\n{\r\n  \"name\": \"Sales Team\",\r\n  \"strategy\": \"simultaneous\",\r\n  \"memberships\": [\r\n    { \"extension\": \"101\", \"timeout_s\": 20 },\r\n    { \"extension\": \"102\", \"timeout_s\": 20 }\r\n  ],\r\n  \"caller_id_pool\": [\"+442079460100\"],\r\n  \"fallback\": { \"type\": \"queue\", \"queue_id\": \"sales\" }\r\n}"
    },
    "related": [
      {
        "label": "Cloud PBX",
        "href": "/products/cloud-pbx/",
        "note": "Hosted PBX with extensions and queues."
      },
      {
        "label": "Call Transfer",
        "href": "/products/call-transfer/",
        "note": "Move calls between users."
      },
      {
        "label": "Call Analytics",
        "href": "/products/call-analytics/",
        "note": "Track user and group outcomes."
      }
    ],
    "faq": [
      {
        "q": "Can multiple phones ring at once?",
        "a": "Yes, ring groups can ring members simultaneously or sequentially, limited by channel capacity."
      },
      {
        "q": "Can users share a caller ID?",
        "a": "Yes, via an approved caller-ID pool; presentation follows destination rules."
      },
      {
        "q": "How do I restrict outbound calls?",
        "a": "Set per-user destination permissions or barring rules in the dashboard or API."
      }
    ]
  },
  "global-voice-routing": {
    "slug": "global-voice-routing",
    "route": "/products/global-voice-routing/",
    "title": "Global Voice Routing",
    "category": "Voice",
    "metaDescription": "Policy-based global call routing across 9 published destinations with LCR, failover and webhook control.",
    "intro": "Route calls dynamically across countries and carriers using policy rules, LCR and real-time failover.",
    "workflow": [
      "Call enters routing engine",
      "Policy and LCR select route",
      "Carrier handoff with failover"
    ],
    "whatIs": "Global Voice Routing is the policy layer that decides which carrier carries a call. Rules can consider destination, caller ID, time of day, price, quality and live failures.",
    "how": [
      {
        "title": "Define routing policies",
        "body": "Create rules by destination prefix, route class, time window and account."
      },
      {
        "title": "Set failover chains",
        "body": "List backup routes and thresholds for answer-seizure ratio or PDD."
      },
      {
        "title": "Test and monitor",
        "body": "Use routing tests and CDRs to verify selected routes before production cutover."
      }
    ],
    "features": [
      {
        "title": "Policy-based routing",
        "body": "Order rules by priority with prefix matching and caller-ID conditions."
      },
      {
        "title": "LCR with quality weighting",
        "body": "Blend price and live quality metrics instead of pure lowest price."
      },
      {
        "title": "Automatic route failover",
        "body": "Retry on another carrier when the primary route fails or degrades."
      },
      {
        "title": "Routing webhooks",
        "body": "Optionally call your app for dynamic per-call routing decisions."
      }
    ],
    "specs": [
      "Routing decisions apply to supported destinations; unpublished corridors are quoted by sales.",
      "Automatic failover can add setup time; thresholds are tuned with support.",
      "Dynamic routing webhooks must respond within the configured timeout to avoid default routing.",
      "Per-second billing applies to connected calls only; failed attempts follow your agreement."
    ],
    "code": {
      "title": "Routing policy example",
      "language": "yaml",
      "body": "# skyTel-routing-policy.yaml\nversion: 1\nroutes:\n  - name: uk-cli-primary\n    match: { destination_prefix: \"+44\", route_class: \"CLI\" }\n    primary: carrier-a\n    fallback:\n      - carrier-b\n      - carrier-c\n    limits: { max_cps: 50 }\n    quality:\n      min_asr: 0.55\n      max_pdd_ms: 3500\n  - name: default-lcr\n    match: { destination_prefix: \"+\" }\n    strategy: lowest_cost_then_quality"
    },
    "related": [
      {
        "label": "Voice Termination",
        "href": "/products/voice-termination/",
        "note": "Termination routes and CLI classes."
      },
      {
        "label": "CC Routes",
        "href": "/products/cc-routes/",
        "note": "High-CPS dialer routing."
      },
      {
        "label": "Destinations",
        "href": "/destinations/",
        "note": "Coverage and published rate cards."
      }
    ],
    "faq": [
      {
        "q": "Can I choose carriers per destination?",
        "a": "Yes, policy rules can pin or prefer carriers for a destination and route class."
      },
      {
        "q": "Does routing include failover?",
        "a": "Yes, failover chains retry on the next carrier when the primary fails or degrades."
      },
      {
        "q": "Can routing be dynamic per call?",
        "a": "Yes, via routing webhooks that return a route decision within the timeout."
      }
    ]
  },
  "wholesale-voice": {
    "slug": "wholesale-voice",
    "route": "/products/wholesale-voice/",
    "title": "Wholesale Voice",
    "category": "Voice",
    "metaDescription": "Wholesale voice termination and origination for carriers, resellers and ITSPs with published rates and 1s/1s billing.",
    "intro": "Buy wholesale termination and DID origination at published rates, with CLI/NCLI/CC routes and no minimum commit.",
    "workflow": [
      "Carrier interconnect SIP",
      "Destination-based LCR",
      "Per-second rated CDRs"
    ],
    "whatIs": "Wholesale Voice is SkyTel's carrier and reseller offering: SIP interconnect, wholesale termination rates and DID origination, sold without a minimum commitment.",
    "how": [
      {
        "title": "Exchange SIP interconnect details",
        "body": "Provide your SBC IPs and codecs; we establish interconnect or credentials."
      },
      {
        "title": "Agree route classes and destinations",
        "body": "Confirm CLI/NCLI/CC permissions and any destination restrictions for your account."
      },
      {
        "title": "Go live and reconcile",
        "body": "Traffic is rated per second and CDRs are available via API for reconciliation."
      }
    ],
    "features": [
      {
        "title": "Carrier-grade SIP interconnect",
        "body": "Interconnect via IP allowlist or authenticated SIP with standard codecs."
      },
      {
        "title": "Wholesale termination rates",
        "body": "Published rates for 9 destinations; other corridors are quoted."
      },
      {
        "title": "DID origination",
        "body": "Wholesale number supply subject to market inventory and regulatory requirements."
      },
      {
        "title": "Per-second CDRs and API",
        "body": "Rated CDRs for reconciliation and downstream billing."
      }
    ],
    "specs": [
      "Wholesale terms, payment terms and credit limits are agreed in a contract; contact sales.",
      "Some destinations require traffic registration or regulatory paperwork.",
      "Fraud thresholds and call limits apply to wholesale accounts and can be tuned.",
      "Published list rates do not include taxes, surcharges or number rental."
    ],
    "code": {
      "title": "Wholesale interconnect INVITE",
      "language": "sip",
      "body": "INVITE sip:+4915123456789@wholesale-edge.skytelservices.com SIP/2.0\r\nVia: SIP/2.0/UDP 198.51.100.10:5060;branch=z9hG4bK-wh9\r\nFrom: <sip:+15550100@reseller.example>;tag=w1\r\nTo: <sip:+4915123456789@skytelservices.com>\r\nCall-ID: wholesale-1001@reseller.example\r\nCSeq: 1 INVITE\r\nP-Asserted-Identity: <sip:+15550100@reseller.example>\r\nPrivacy: none\r\nContent-Type: application/sdp\r\nContent-Length: 196\r\n\r\nv=0\r\no=- 5 5 IN IP4 198.51.100.10\r\ns=-\r\nc=IN IP4 198.51.100.10\r\nt=0 0\r\nm=audio 49200 RTP/AVP 8\r\na=rtpmap:8 PCMA/8000"
    },
    "related": [
      {
        "label": "Voice Termination",
        "href": "/products/voice-termination/",
        "note": "Retail and wholesale termination details."
      },
      {
        "label": "Voice Origination",
        "href": "/products/voice-origination/",
        "note": "DID origination and routing."
      },
      {
        "label": "Pricing",
        "href": "/pricing/",
        "note": "Published list rates and calculator."
      }
    ],
    "faq": [
      {
        "q": "Do you require a minimum volume commitment?",
        "a": "No. Wholesale pay-as-you-go has no minimum commitment; volume tiers are optional."
      },
      {
        "q": "Can we interconnect over IP?",
        "a": "Yes. SIP interconnect with IP allowlisting or credentials is the standard setup."
      },
      {
        "q": "Are CLI routes available?",
        "a": "CLI, NCLI and CC route classes are available for supported destinations subject to local regulation."
      }
    ]
  },
  "automated-call-management": {
    "slug": "automated-call-management",
    "route": "/products/automated-call-management/",
    "title": "Automated Call Management",
    "category": "Voice",
    "metaDescription": "Automate inbound call handling with IVR, routing rules, webhooks and schedule-aware decisions.",
    "intro": "Replace manual reception with automated menus, routing schedules and webhook-driven call handling.",
    "workflow": [
      "Call arrives",
      "Schedule or IVR rule evaluated",
      "Route, record or deflect"
    ],
    "whatIs": "Automated Call Management handles inbound calls without an agent: IVR menus, opening-hours logic, caller lookup via webhook and routing to the right queue or extension.",
    "how": [
      {
        "title": "Define call flows",
        "body": "Build IVR menus, business-hours rules and holiday exceptions."
      },
      {
        "title": "Integrate your data",
        "body": "Call a webhook at call start to look up the caller or choose a route."
      },
      {
        "title": "Review outcomes",
        "body": "Use CDRs and event logs to tune menus and deflection rules."
      }
    ],
    "features": [
      {
        "title": "IVR menus with DTMF",
        "body": "Multi-level menus with optional text-to-speech prompts."
      },
      {
        "title": "Schedule and holiday routing",
        "body": "Different treatment inside and outside business hours."
      },
      {
        "title": "Webhook-driven decisions",
        "body": "Look up callers in your CRM before routing."
      },
      {
        "title": "Deflection to voicemail or SMS",
        "body": "End the call with a message or trigger an SMS follow-up."
      }
    ],
    "specs": [
      "Text-to-speech prompt costs and quality depend on the selected voice provider and language.",
      "Webhook latency adds to call setup; configure timeouts carefully.",
      "Automated flows do not replace emergency dispatch services.",
      "Usage bills at published voice rates for connected legs."
    ],
    "code": {
      "title": "Call-flow webhook decision",
      "language": "json",
      "body": "POST https://app.example/voice/route-decision\r\n{\r\n  \"call_id\": \"call_abc\",\r\n  \"from\": \"+15550100\",\r\n  \"to\": \"+442079460100\",\r\n  \"collected_digits\": \"2\",\r\n  \"response\": {\r\n    \"action\": \"route\",\r\n    \"target\": \"queue:support\",\r\n    \"play_prompt\": \"Connecting you to support.\"\r\n  }\r\n}"
    },
    "related": [
      {
        "label": "Cloud PBX",
        "href": "/products/cloud-pbx/",
        "note": "Hosted IVR and queues."
      },
      {
        "label": "Call Forwarding",
        "href": "/products/call-forwarding/",
        "note": "Simple rules without full automation."
      },
      {
        "label": "Voice API",
        "href": "/products/voice-api/",
        "note": "Custom call control from code."
      }
    ],
    "faq": [
      {
        "q": "Can I route calls based on caller input?",
        "a": "Yes. IVR DTMF input can drive routing, webhooks and voicemail deflection."
      },
      {
        "q": "Can I change rules by time of day?",
        "a": "Yes. Schedules and holiday calendars are supported per flow."
      },
      {
        "q": "Do I need a developer for webhooks?",
        "a": "Webhooks are optional; basic IVR and schedules can be configured without code."
      }
    ]
  },
  "ai-calling-workflows": {
    "slug": "ai-calling-workflows",
    "route": "/products/ai-calling-workflows/",
    "title": "AI Calling Workflows",
    "category": "Voice",
    "metaDescription": "Connect AI voice agents to SkyTel Voice API with real-time media, webhooks and call-control tools.",
    "intro": "Run AI voice agents on SkyTel calls with real-time media streaming, tool calls and handoff to humans.",
    "workflow": [
      "Inbound or outbound call",
      "Media stream to AI agent",
      "Agent returns text or action"
    ],
    "whatIs": "AI Calling Workflows connect a voice agent to phone calls: SkyTel streams call audio to your model and accepts actions such as speaking, transferring or ending the call.",
    "how": [
      {
        "title": "Open a media stream",
        "body": "Start a call via Voice API or receive inbound on a DID and connect the WebSocket media stream to your agent."
      },
      {
        "title": "Process and respond",
        "body": "Your agent receives audio or transcript events and returns play, transfer or hangup actions."
      },
      {
        "title": "Hand off or log",
        "body": "Transfer to a human queue when needed and store transcript and CDR together."
      }
    ],
    "features": [
      {
        "title": "Bidirectional media streaming",
        "body": "Stream call audio over WebSocket to your AI stack."
      },
      {
        "title": "Call-control actions",
        "body": "Play audio, gather DTMF, transfer, record and hang up via API."
      },
      {
        "title": "Tool invocations",
        "body": "Let the agent call your APIs to look up orders, book appointments or send WhatsApp follow-ups."
      },
      {
        "title": "Human handoff",
        "body": "Warm or blind transfer to Cloud PBX queues or external numbers."
      }
    ],
    "specs": [
      "AI model latency and cost are separate from SkyTel voice usage; choose models that meet your latency target.",
      "Real-time streaming requires a stable network connection and supported audio format.",
      "Recording and transcription require consent notices where applicable.",
      "AI-generated speech must comply with local disclosure and telemarketing rules."
    ],
    "code": {
      "title": "Start a call and attach a media stream",
      "language": "json",
      "body": "POST /v1/calls\r\nAuthorization: Bearer $SKYTEL_API_KEY\r\n{\r\n  \"to\": \"+442079460100\",\r\n  \"from\": \"+12125550100\",\r\n  \"stream\": {\r\n    \"url\": \"wss://agent.example/media\",\r\n    \"format\": \"pcm16_8k\",\r\n    \"bidirectional\": true\r\n  },\r\n  \"webhook\": { \"url\": \"https://agent.example/events\", \"events\": [\"call.answered\", \"call.ended\"] },\r\n  \"metadata\": { \"workflow\": \"appointment-reminder\", \"customer_id\": \"c_123\" }\r\n}"
    },
    "related": [
      {
        "label": "Voice API",
        "href": "/products/voice-api/",
        "note": "Base call-control API and media streams."
      },
      {
        "label": "AI Transcription",
        "href": "/products/ai-transcription/",
        "note": "Transcripts and call intelligence."
      },
      {
        "label": "AI Voice Agents",
        "href": "/use-cases/ai-voice-whatsapp-agents/",
        "note": "End-to-end agent playbook."
      }
    ],
    "faq": [
      {
        "q": "Which audio formats are supported?",
        "a": "Media streams support common PCM encodings; exact format support is documented and confirmed in sandbox."
      },
      {
        "q": "Can the agent transfer to a human?",
        "a": "Yes. The agent can call the transfer action to move the call to a queue or DID."
      },
      {
        "q": "Is the AI model included?",
        "a": "No. SkyTel provides telephony and media transport; you bring the model or agent framework."
      }
    ]
  },
  "cc-routes": {
    "slug": "cc-routes",
    "route": "/products/cc-routes/",
    "title": "CC Routes",
    "category": "Voice",
    "metaDescription": "High-CPS voice termination for contact-center dialers with CLI/NCLI/CC route classes and 1s/1s billing.",
    "intro": "Terminate high-CPS dialer traffic with premium CLI, real-time routing control and per-second billing.",
    "workflow": [
      "Dialer sends calls",
      "CPS and fraud checks",
      "Carrier route selected"
    ],
    "whatIs": "CC Routes is a termination product tuned for predictive and progressive dialers: high concurrent call capacity, CLI handling and event streams that let your dialer react to call outcomes.",
    "how": [
      {
        "title": "Connect your dialer",
        "body": "Use SIP trunks or the Voice API; tell us expected CPS, concurrency and destinations."
      },
      {
        "title": "Select route class and CLI policy",
        "body": "Choose CLI, NCLI or CC routes per campaign and set approved caller IDs."
      },
      {
        "title": "Consume CDRs and events",
        "body": "Stream per-call events to update campaign pacing and reconcile billing."
      }
    ],
    "features": [
      {
        "title": "High-CPS termination",
        "body": "Concurrency and CPS limits are raised on approved accounts based on traffic profile."
      },
      {
        "title": "Route classes",
        "body": "CLI, NCLI and CC options with destination-specific presentation rules."
      },
      {
        "title": "Real-time event stream",
        "body": "Webhook events for call progress and completion keep dialer pacing accurate."
      },
      {
        "title": "Fraud controls",
        "body": "Destination allowlists, CPS caps and anomaly checks protect the account."
      }
    ],
    "specs": [
      "CPS allocations are confirmed per account; do not assume carrier capacity before approval.",
      "Answer-seizure ratio depends on destination, carrier and list quality and is not guaranteed.",
      "CLI presentation is subject to local regulation and may be altered or rejected by destination carriers.",
      "Optional volume tiers apply at 100,000+ and 500,000+ minutes/month from the unified rate source."
    ],
    "code": {
      "title": "Dialer call event webhook",
      "language": "json",
      "body": "POST https://dialer.example/skytel-events\r\n{\r\n  \"event\": \"call.completed\",\r\n  \"call_id\": \"cc_8821\",\r\n  \"campaign\": \"renewals-q1\",\r\n  \"to\": \"+12125550199\",\r\n  \"from\": \"+18005550100\",\r\n  \"started_at\": \"2026-01-01T12:00:01Z\",\r\n  \"answered_at\": \"2026-01-01T12:00:07Z\",\r\n  \"billable_seconds\": 31,\r\n  \"hangup_cause\": \"NORMAL_CLEARING\",\r\n  \"route_class\": \"CC\"\r\n}"
    },
    "related": [
      {
        "label": "Voice Termination",
        "href": "/products/voice-termination/",
        "note": "Route classes and termination coverage."
      },
      {
        "label": "Call Analytics",
        "href": "/products/call-analytics/",
        "note": "CDRs and route-quality reporting."
      },
      {
        "label": "AI Dialer",
        "href": "/solutions/ai-dialer/",
        "note": "Dialer solution blueprint."
      }
    ],
    "faq": [
      {
        "q": "What CPS can CC Routes handle?",
        "a": "Limits are set per account and IP based on your traffic profile; contact sales to raise CPS."
      },
      {
        "q": "Do you support CLI and NCLI?",
        "a": "Yes, subject to the destination's regulatory rules and account approval."
      },
      {
        "q": "How is dialer traffic billed?",
        "a": "Per second (1s/1s) at published per-minute rates with no minimum commitment."
      }
    ]
  },
  "ai-dialer": {
    "slug": "ai-dialer",
    "route": "/solutions/ai-dialer/",
    "title": "AI Dialer",
    "category": "Solution",
    "metaDescription": "AI dialer solution combining CC Routes, Voice API control, webhooks and AI agent handoff for outbound campaigns.",
    "intro": "Run outbound campaigns with programmable pacing, AI conversation handling and live human handoff.",
    "workflow": [
      "Campaign queue",
      "Dialer places calls over CC Routes",
      "AI or human handles outcome"
    ],
    "whatIs": "AI Dialer combines high-CPS CC Routes with Voice API routing control and optional AI conversation handling, so teams can run outbound campaigns without building carrier integrations.",
    "how": [
      {
        "title": "Define the campaign",
        "body": "Set destinations, caller IDs, calling windows and disposition rules."
      },
      {
        "title": "Connect dialing logic",
        "body": "Use your dialer or a voice-agent platform; SkyTel provides SIP/API connectivity and events."
      },
      {
        "title": "Handle outcomes",
        "body": "Route answered calls to AI agents or human queues and record dispositions in your CRM."
      }
    ],
    "features": [
      {
        "title": "Programmable pacing inputs",
        "body": "Real-time call progress events let your dialer adjust pacing safely."
      },
      {
        "title": "AI or human handling",
        "body": "Connect answered calls to a media-stream agent or transfer to a human queue."
      },
      {
        "title": "Caller-ID and compliance controls",
        "body": "Manage approved caller IDs and respect calling windows per destination."
      },
      {
        "title": "Campaign analytics",
        "body": "CDRs and events include campaign metadata for disposition reporting."
      }
    ],
    "specs": [
      "Abandonment-rate and calling-window rules differ by country and are the caller's responsibility.",
      "AI disclosure and consent requirements apply in many jurisdictions.",
      "CPS limits and carrier approval are required before high-volume launching.",
      "Voice usage bills per second (1s/1s) at destination rates."
    ],
    "code": {
      "title": "Campaign dispatch and outcome event",
      "language": "json",
      "body": "{\r\n  \"campaign\": \"welcome-calls\",\r\n  \"dispatch\": { \"to\": \"+12125550142\", \"from\": \"+18005550100\", \"metadata\": { \"lead_id\": \"L-991\" } },\r\n  \"outcome\": {\r\n    \"event\": \"call.disposition\",\r\n    \"call_id\": \"dial_551\",\r\n    \"result\": \"answered_ai\",\r\n    \"duration_s\": 64,\r\n    \"next_action\": \"send_whatsapp_summary\"\r\n  }\r\n}"
    },
    "related": [
      {
        "label": "CC Routes",
        "href": "/products/cc-routes/",
        "note": "High-CPS termination underneath the dialer."
      },
      {
        "label": "Voice API",
        "href": "/products/voice-api/",
        "note": "Call control and media streaming."
      },
      {
        "label": "AI Calling Workflows",
        "href": "/products/ai-calling-workflows/",
        "note": "Connect agents to calls."
      }
    ],
    "faq": [
      {
        "q": "Do I need my own dialer?",
        "a": "You can bring a dialer or agent platform, or use SkyTel's API and event stream with your own pacing logic."
      },
      {
        "q": "Can AI handle answered calls?",
        "a": "Yes. Answered calls can connect to a media-stream AI agent with human transfer fallback."
      },
      {
        "q": "Is caller-ID management included?",
        "a": "You can configure approved caller IDs; local regulations still govern presentation."
      }
    ]
  },
  "business-voip": {
    "slug": "business-voip",
    "route": "/solutions/business-voip/",
    "title": "Business VoIP",
    "category": "Solution",
    "metaDescription": "Business VoIP solution with hosted Cloud PBX, local DIDs, IVR, queues and published per-second voice rates.",
    "intro": "Give your business a hosted phone system with local numbers, IVR, queues and no hardware.",
    "workflow": [
      "Choose numbers",
      "Configure IVR and extensions",
      "Staff answer on SIP or mobile"
    ],
    "whatIs": "Business VoIP packages SkyTel Cloud PBX with phone numbers and voice termination for teams that want a hosted phone system without a capital purchase.",
    "how": [
      {
        "title": "Pick numbers and a PBX",
        "body": "Choose local DIDs in supported markets and provision a hosted PBX instance."
      },
      {
        "title": "Build call flows",
        "body": "Create an IVR, business-hours schedule, ring groups and voicemail boxes."
      },
      {
        "title": "Onboard users",
        "body": "Connect SIP desk phones or softphones; configure mobile forwarding for remote staff."
      }
    ],
    "features": [
      {
        "title": "Hosted PBX features",
        "body": "IVR, queues, ring groups, voicemail-to-email and call recording options."
      },
      {
        "title": "Local number presence",
        "body": "Provision numbers in published markets so customers call locally."
      },
      {
        "title": "Per-second voice rates",
        "body": "Calls bill 1s/1s at published rates with no minimum commitment."
      },
      {
        "title": "Web and API management",
        "body": "Administer users and call flows from the dashboard or API."
      }
    ],
    "specs": [
      "PBX licence and number rental fees are not published \u2014 request a quote.",
      "Cloud PBX feature availability depends on the selected plan.",
      "Emergency calling requires registered addresses per user.",
      "Recording and transcription require consent notices where applicable."
    ],
    "code": {
      "title": "Business VoIP provisioning example",
      "language": "json",
      "body": "POST /v1/pbx/instances\r\n{\r\n  \"name\": \"acme-hq\",\r\n  \"region\": \"eu\",\r\n  \"numbers\": [\"+442079460100\"],\r\n  \"ivr\": { \"greeting\": \"Welcome to Acme\", \"menu\": [ { \"digit\": \"1\", \"action\": \"ring_group\", \"target\": \"sales\" } ] },\r\n  \"business_hours\": { \"timezone\": \"Europe/London\", \"open\": \"09:00\", \"close\": \"17:30\" }\r\n}"
    },
    "related": [
      {
        "label": "Cloud PBX",
        "href": "/products/cloud-pbx/",
        "note": "Underlying hosted PBX product."
      },
      {
        "label": "SIP Trunking",
        "href": "/products/sip-trunking/",
        "note": "Keep an existing PBX."
      },
      {
        "label": "Phone Numbers",
        "href": "/products/phone-numbers/",
        "note": "Local and toll-free DIDs."
      }
    ],
    "faq": [
      {
        "q": "Do I need to buy phones?",
        "a": "No. Use softphones or SIP desk phones; compatible existing SIP hardware may also work."
      },
      {
        "q": "Can remote staff use it?",
        "a": "Yes. Softphones and mobile forwarding let staff answer from anywhere with connectivity."
      },
      {
        "q": "Is there a minimum contract?",
        "a": "Voice usage has no minimum commitment; PBX licence terms are confirmed with sales."
      }
    ]
  },
  "contact-centers": {
    "slug": "contact-centers",
    "route": "/solutions/contact-centers/",
    "title": "Contact Centers",
    "category": "Solution",
    "metaDescription": "Contact-center solution with high-CPS voice, WhatsApp/SMS, queues, recording webhooks and analytics.",
    "intro": "Unify inbound queues, outbound dialing and WhatsApp messaging in one contact-center deployment.",
    "workflow": [
      "Interactions arrive by voice or message",
      "Queue and routing rules",
      "Agent handles, analytics log"
    ],
    "whatIs": "Contact Centers combines SkyTel voice, CC Routes and WhatsApp/SMS APIs so inbound and outbound interactions share one account, one webhook model and one billing source.",
    "how": [
      {
        "title": "Map channels and queues",
        "body": "Define voice queues, messaging webhooks and routing rules for skills or hours."
      },
      {
        "title": "Connect agents and CRM",
        "body": "Use Cloud PBX endpoints or your own agent desktop via Voice API and media streams."
      },
      {
        "title": "Measure and optimize",
        "body": "Use CDRs, call events and message delivery receipts to populate reporting."
      }
    ],
    "features": [
      {
        "title": "Unified voice and messaging",
        "body": "Voice, WhatsApp and SMS on the same account with shared event handling."
      },
      {
        "title": "High-CPS outbound",
        "body": "CC Routes supports dialer campaigns alongside inbound queues."
      },
      {
        "title": "Recording and transcription options",
        "body": "Enable recording and AI transcription where consent requirements are met."
      },
      {
        "title": "Fraud and routing controls",
        "body": "Per-account CPS limits, destination allowlists and CLI policy."
      }
    ],
    "specs": [
      "Agent desktop software is not included; integrate your CRM or CCaaS platform via API and webhooks.",
      "Recording, transcription and AI features are subject to local consent and disclosure rules.",
      "Queue and PBX licence fees are quoted by sales.",
      "CPS and channel limits are set per account."
    ],
    "code": {
      "title": "Contact-center interaction event",
      "language": "json",
      "body": "{\r\n  \"event\": \"interaction.ended\",\r\n  \"interaction_id\": \"int_4471\",\r\n  \"channel\": \"voice\",\r\n  \"queue\": \"support\",\r\n  \"agent_id\": \"a_22\",\r\n  \"wait_seconds\": 18,\r\n  \"talk_seconds\": 143,\r\n  \"recording_url\": \"https://api.skytelservices.com/v1/recordings/int_4471\",\r\n  \"crm_record\": \"case_8821\"\r\n}"
    },
    "related": [
      {
        "label": "CC Routes",
        "href": "/products/cc-routes/",
        "note": "Outbound dialer termination."
      },
      {
        "label": "WhatsApp API",
        "href": "/products/whatsapp-api/",
        "note": "Messaging channel for the center."
      },
      {
        "label": "Cloud PBX",
        "href": "/products/cloud-pbx/",
        "note": "Queues and agent extensions."
      }
    ],
    "faq": [
      {
        "q": "Can we run inbound and outbound together?",
        "a": "Yes. Voice queues and CC Routes outbound campaigns share the same account."
      },
      {
        "q": "Do you provide agent software?",
        "a": "No. SkyTel provides telephony, messaging and APIs; your CCaaS or CRM desktop integrates via webhooks."
      },
      {
        "q": "Is WhatsApp available in the contact center?",
        "a": "Yes. WhatsApp Business API shares the account and can be routed through your integration."
      }
    ]
  },
  "enterprise-voice": {
    "slug": "enterprise-voice",
    "route": "/solutions/enterprise-voice/",
    "title": "Enterprise Voice",
    "category": "Solution",
    "metaDescription": "Enterprise voice solution combining Cloud PBX, SIP trunks, Teams Direct Routing and local DIDs with porting.",
    "intro": "Connect offices, Microsoft Teams and remote staff with hosted PBX, SIP trunks and local numbers.",
    "workflow": [
      "Connect sites and Teams",
      "Route numbers and extensions",
      "Central admin and CDRs"
    ],
    "whatIs": "Enterprise Voice packages hosted PBX, SIP trunking, Teams Direct Routing and number management for organisations replacing legacy PBX estates.",
    "how": [
      {
        "title": "Connect existing PBX or Teams",
        "body": "Use SIP trunks or Teams Direct Routing; retain existing hardware where it works."
      },
      {
        "title": "Centralise numbers and routing",
        "body": "Port numbers, manage sites and assign local DIDs per office."
      },
      {
        "title": "Administer and report",
        "body": "Manage extensions, permissions and call records centrally."
      }
    ],
    "features": [
      {
        "title": "Teams Direct Routing",
        "body": "Connect Microsoft Teams to SkyTel SIP trunks using a certified SBC configuration."
      },
      {
        "title": "Multi-site numbering",
        "body": "Assign local DIDs per country and route between sites."
      },
      {
        "title": "Number porting",
        "body": "Consolidate existing numbers with port requests tracked via API."
      },
      {
        "title": "Admin controls",
        "body": "Per-user permissions, caller-ID pools and CDR access."
      }
    ],
    "specs": [
      "Licence and platform fees are quoted; only voice usage has published per-second rates.",
      "Emergency calling requires per-site address registration and market availability checks.",
      "Teams integration requires tenant admin access and a supported SBC deployment.",
      "Porting timelines depend on incumbent carriers and regulators."
    ],
    "code": {
      "title": "Enterprise site and Teams trunk example",
      "language": "json",
      "body": "{\r\n  \"site\": { \"name\": \"London HQ\", \"country\": \"GB\", \"emergency_address\": \"[registered address]\" },\r\n  \"teams_direct_routing\": {\r\n    \"enabled\": true,\r\n    \"sbc_fqdn\": \"sbc.acme.example\",\r\n    \"numbers\": [\"+442079460100\"],\r\n    \"media_bypass\": true\r\n  },\r\n  \"trunk\": { \"channels\": 60, \"codecs\": [\"PCMA\", \"G722\"] }\r\n}"
    },
    "related": [
      {
        "label": "SIP Trunking",
        "href": "/products/sip-trunking/",
        "note": "Trunk configuration details."
      },
      {
        "label": "Cloud PBX",
        "href": "/products/cloud-pbx/",
        "note": "Hosted PBX if you retire legacy hardware."
      },
      {
        "label": "Number Portability",
        "href": "/products/number-portability/",
        "note": "Consolidate existing numbers."
      }
    ],
    "faq": [
      {
        "q": "Can we keep our existing PBX?",
        "a": "Yes. Connect it over SIP trunking; hosted PBX is optional."
      },
      {
        "q": "Do you support Microsoft Teams?",
        "a": "Yes, with Teams Direct Routing subject to tenant and SBC configuration."
      },
      {
        "q": "Can we port numbers across countries?",
        "a": "Porting is possible in eligible markets; timelines depend on incumbents and regulators."
      }
    ],
    "metaTitle": "Enterprise Voice Solutions \u2014 SkyTel Services"
  },
  "telecom-operators": {
    "slug": "telecom-operators",
    "route": "/solutions/telecom-operators/",
    "title": "Telecom Operators",
    "category": "Solution",
    "metaDescription": "Wholesale voice and number supply for telecom operators, ISPs and resellers with published rates and API CDRs.",
    "intro": "Buy wholesale termination, DID origination and interconnect from SkyTel with per-second billing.",
    "workflow": [
      "Operator interconnect",
      "Wholesale rate lookup",
      "Rated CDR export"
    ],
    "whatIs": "Telecom Operators is a wholesale commercial package for carriers, ISPs and resellers needing termination, origination and number supply via SIP interconnect and APIs.",
    "how": [
      {
        "title": "Establish interconnect",
        "body": "Exchange SIP details and agree route classes, destinations and credit terms."
      },
      {
        "title": "Order numbers and routes",
        "body": "Provision number blocks or ports through the API and confirm regulatory paperwork per market."
      },
      {
        "title": "Reconcile traffic",
        "body": "Pull rated CDRs and event data for downstream billing and dispute resolution."
      }
    ],
    "features": [
      {
        "title": "Wholesale termination",
        "body": "Published list rates for 9 destinations; other corridors quoted."
      },
      {
        "title": "DID origination",
        "body": "Wholesale number supply subject to inventory and local rules."
      },
      {
        "title": "API-first operations",
        "body": "CDR, number and port endpoints for automated provisioning."
      },
      {
        "title": "Route-class controls",
        "body": "CLI/NCLI/CC permissions and destination restrictions per agreement."
      }
    ],
    "specs": [
      "Wholesale contracts, credit limits and payment terms are agreed with sales.",
      "Regulatory registration or traffic registration may be required in some destinations.",
      "Rates exclude taxes, surcharges and number rental unless stated in the agreement.",
      "Interconnect redundancy requires you to provide multiple SBC endpoints."
    ],
    "code": {
      "title": "Wholesale CDR pull example",
      "language": "http",
      "body": "GET /v1/cdrs?direction=outbound&destination_prefix=%2B44&from=2026-01-01T00:00:00Z&to=2026-01-01T01:00:00Z\r\nAuthorization: Bearer $SKYTEL_API_KEY\r\n\r\n200 OK\r\n{\r\n  \"data\": [\r\n    { \"call_id\": \"ws_9931\", \"from\": \"+15550100\", \"to\": \"+442079460100\", \"billable_seconds\": 12, \"rate_per_min\": 0.0020, \"amount_usd\": 0.0004 }\r\n  ],\r\n  \"next_cursor\": \"[opaque]\"\r\n}"
    },
    "related": [
      {
        "label": "Wholesale Voice",
        "href": "/products/wholesale-voice/",
        "note": "Wholesale product details."
      },
      {
        "label": "Voice Termination",
        "href": "/products/voice-termination/",
        "note": "Route classes and coverage."
      },
      {
        "label": "Pricing",
        "href": "/pricing/",
        "note": "Published rates and calculator."
      }
    ],
    "faq": [
      {
        "q": "Do you offer wholesale discounts?",
        "a": "Published list rates apply; optional volume tiers apply at 100,000+ and 500,000+ minutes per month."
      },
      {
        "q": "Can we resell numbers?",
        "a": "Resale terms depend on the market and your agreement; some markets require regulatory authorisation."
      },
      {
        "q": "How are CDRs delivered?",
        "a": "Rated CDRs are available via the REST API and events via webhooks."
      }
    ]
  }
};
