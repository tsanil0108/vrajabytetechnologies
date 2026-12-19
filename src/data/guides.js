export const guides = [
  {
    path: "/guides/lead-follow-up-automation/",
    label: "Lead follow-up",
    title: "From ad enquiry to booked visit",
    heading: "Who calls the next lead?",
    groups: [3, 4],
    service: "crm-development",
    summary:
      "Connect Google and Meta enquiries to your CRM. See how lead routing, WhatsApp replies and reminders can keep a property enquiry moving.",
    scenario:
      "Someone asks about a two-bedroom flat at 10 pm. One salesperson sees the WhatsApp message and another opens the lead form in the morning. Without a shared record, both may call the same person.",
    steps: [
      [
        "Capture",
        "Save the campaign, preferred location and contact details together. Look for an existing enquiry before adding a new one.",
      ],
      [
        "Assign",
        "Give one team member the next action. Send a short acknowledgement on the channel the customer has agreed to use.",
      ],
      [
        "Follow up",
        "Offer a viewing slot. Stop automated reminders when the person replies, books or opts out.",
      ],
      [
        "Review",
        "Compare enquiries, qualified conversations and visits for each campaign. A cheaper lead may cost more per visit.",
      ],
    ],
    example:
      "Suppose two campaigns each cost ₹10,000. One generates 100 leads and four visits. The other generates 50 leads and ten visits. The second costs ₹1,000 per visit against ₹2,500 for the first. These are example figures.",
    check:
      "Bring your lead form, your sales stages and one example of a missed follow-up. Remove personal details first.",
    source: [
      "Microsoft Learn",
      "https://learn.microsoft.com/en-us/azure/architecture/integration/integration-get-started",
    ],
  },
  {
    path: "/guides/api-integration/",
    label: "API integration",
    title: "Connecting business apps with APIs",
    heading: "Let one order update every system.",
    groups: [1, 2],
    service: "custom-software-development",
    summary:
      "Plan an API integration between your store, inventory system and delivery team. Learn when to use an immediate response or a background update.",
    scenario:
      "A buyer places an order. The store needs a quick confirmation, the warehouse needs the right stock count and the courier needs a shipment request. Copying the same details into three tools makes corrections hard to trace.",
    steps: [
      [
        "Order",
        "Agree on the order number, item codes and address fields. Decide which application owns each value.",
      ],
      [
        "Validate",
        "Check stock before promising delivery. Show a clear option if an item is unavailable.",
      ],
      [
        "Dispatch",
        "Once the order is accepted, send the courier request in the background. Reuse the order reference so a retry can be recognised.",
      ],
      [
        "Reconcile",
        "Record the tracking number against the order. Give staff a list of deliveries that need a manual check.",
      ],
    ],
    example:
      "If the courier takes a minute to respond, the buyer can still see an accepted order with shipment pending. The tracking link appears only after the courier confirms it.",
    check:
      "Bring a sample order without customer details, the apps you use and their API documentation. We can map each field before estimating the integration.",
    source: [
      "Microsoft Learn",
      "https://learn.microsoft.com/en-us/azure/architecture/integration/integration-get-started",
    ],
  },
  {
    path: "/guides/business-dashboards/",
    label: "Dashboards",
    title: "Designing a sales dashboard",
    heading: "Which quotes need attention?",
    groups: [1, 3],
    service: "crm-development",
    summary:
      "Turn enquiries, quotes and confirmed bookings into a dashboard that helps a service team decide who to call next.",
    scenario:
      "A moving company has plenty of enquiries, but several quotes are still waiting for a response. A monthly sales total cannot tell the team which customers need a call today.",
    steps: [
      [
        "Collect",
        "Record the move date, quote value, owner and next action. Give each enquiry one reference across calls and messages.",
      ],
      [
        "Group",
        "Separate new enquiries, surveys, quotes and bookings. Make cancelled work visible without counting it as booked.",
      ],
      [
        "Prioritise",
        "Show upcoming moves with overdue follow-ups first. Let a manager filter the queue by salesperson or area.",
      ],
      [
        "Act",
        "Open the record, log the call and set a new follow-up date. Recalculate the queue when the status changes.",
      ],
    ],
    example:
      "A ₹30,000 quote for next month may be less urgent than a ₹12,000 move scheduled tomorrow. Combine the moving date with the last contact date before sorting by value.",
    check:
      "Share an anonymised column list and the three decisions your manager makes every morning. Start with those decisions before choosing charts.",
  },
  {
    path: "/guides/software-release-testing/",
    label: "Testing & launch",
    title: "Testing a website before launch",
    heading: "Does the whole journey work?",
    groups: [0, 5],
    service: "website-development",
    summary:
      "A practical website launch checklist covering mobile layouts, enquiry forms, automated checks, search visibility and deployment.",
    scenario:
      "A quote form may look fine on a laptop and still lose enquiries on a phone. A useful release check follows the customer all the way from a search result to a confirmed submission.",
    steps: [
      [
        "Build",
        "Create a production build from the proposed changes. Flag broken imports and missing assets before publishing.",
      ],
      [
        "Test",
        "Try the main journey on desktop and a narrow phone. Check invalid fields, a slow response, a failed submission and a retry.",
      ],
      [
        "Preview",
        "Review the final page titles, headings, contact links and prices. Confirm where a test enquiry should arrive before sending it.",
      ],
      [
        "Release",
        "Publish the approved version. Recheck the public URL, monitor errors and keep the previous working version available.",
      ],
    ],
    example:
      "A simulated email response can verify the form fields and error messages. To confirm delivery, send an authorised test and check the receiving inbox separately.",
    check:
      "List the paths customers use most, who reviews the preview and who can confirm a test enquiry. Include any pages that must stay private.",
    source: [
      "GitHub Docs",
      "https://docs.github.com/en/actions/get-started/understand-github-actions",
    ],
  },
];
