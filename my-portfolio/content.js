export const projects = [
  {
    title: "RetentionAI",
    url: "https://customer-retention-ai-crx5.onrender.com/",
    color: "#124e90",
    access: "Sign in to ChurnGuard AI to use the dashboard.",
    flow: [
      ["Profile an account", "Enter tenure, charges and service choices."],
      ["Estimate risk", "See the churn probability and risk category."],
      [
        "Inspect drivers",
        "Compare which inputs raised or lowered the estimate.",
      ],
    ],
    category: "Predictive analytics",
    repo: "RetentionAI",
    stack: "Python · FastAPI · React · PostgreSQL · XGBoost · SHAP",
    intro: "See which subscribers might leave and what drives the prediction.",
    problem:
      "A churn score alone gives a retention team little to discuss. Which account details pushed the estimate up or down?",
    build:
      "I connected a React dashboard to a FastAPI prediction service. XGBoost estimates churn risk, and SHAP attributes the prediction to inputs such as tenure, contract and monthly charges. PostgreSQL stores the prediction history.",
    result:
      "The dashboard brings single-account inputs, CSV uploads and a recent prediction chart into one view. The interface uses the name ChurnGuard AI.",
    limit:
      "The capture uses simulated API responses. The displayed score illustrates the interface. Its accuracy on a new customer base would need separate evaluation.",
  },
  {
    title: "Auralis AI",
    url: "https://medical-ai-clinical-documentation-2.onrender.com/",
    color: "#513799",
    access: "Try Sample Encounters with fictional data.",
    flow: [
      ["Capture speech", "Use a sample conversation or audio recording."],
      [
        "Review the transcript",
        "Check speaker labels and correct individual lines.",
      ],
      [
        "Edit the note",
        "Compare the SOAP draft with the source before export.",
      ],
    ],
    category: "Clinical documentation",
    repo: "Medical-ai-clinical-documentation",
    stack: "TypeScript · React · Express · FastAPI",
    intro:
      "Turn a clinical conversation into a draft note a clinician can check.",
    problem:
      "A clinician reviewing a long conversation needs to trace the summary back to what each speaker said.",
    build:
      "I built a workspace for audio capture, speaker-labelled transcription and editable SOAP notes. The React interface pairs the transcript with subjective findings, objective findings, assessment and plan.",
    result:
      "A sample encounter shows the source conversation beside the draft. Users can edit segments, review the note and prepare an export.",
    limit:
      "The screenshot uses a fictional built-in encounter with the AI engine offline. Clinical use requires human review, validation and appropriate safeguards for patient data.",
  },
  {
    title: "BusPilot",
    url: "https://buspilot.onrender.com/",
    color: "#00634c",
    access: "Sign in to the OpsPilot workspace to continue.",
    flow: [
      ["Import records", "Load customer and order data from CSV files."],
      ["Plan a follow-up", "Find delayed orders and draft a response."],
      ["Check approvals", "Review proposed actions and the activity log."],
    ],
    category: "Workflow automation",
    repo: "BusPilot",
    stack: "React · TypeScript · CSV · Browser storage",
    intro:
      "Turn scattered order and customer records into actions a team can approve.",
    problem:
      "When a delivery slips, support needs the order history, the customer record and a decision on who can follow up.",
    build:
      "I built a CSV import flow and a workspace for customers, orders and tickets. A planning layer prepares actions and routes sensitive steps to an approval queue.",
    result:
      "The demo dashboard surfaces delayed orders, inactive customers and pending approvals. An operator can inspect proposed actions and review the activity log.",
    limit:
      "This prototype uses local demo records. External delivery, worker status and integrations shown in the interface are simulated.",
  },
  {
    title: "Banking Management System",
    url: "https://banking-management-system-django.onrender.com/",
    color: "#823919",
    access: "Administrator sign-in required.",
    flow: [
      ["Check activity", "Compare monthly transactions and account totals."],
      ["Find a record", "Look up customers, accounts and loans."],
      ["Prepare a report", "Filter the records and export the relevant data."],
    ],
    category: "Business administration",
    repo: "Banking-Management-System-Django",
    stack: "Python · Django · Bootstrap · Chart.js",
    intro:
      "Bring account records, transactions and reporting into one admin workspace.",
    problem:
      "Checking a balance or preparing a report becomes tedious when records are spread across separate files.",
    build:
      "I used Django models and authenticated views to connect customers, accounts, loans and transactions. The dashboard presents aggregate figures and monthly activity with Chart.js.",
    result:
      "An administrator can move from overview charts to individual record lists, edit entries and prepare reports.",
    limit:
      "The screenshot renders the dashboard template with synthetic figures. This educational project is unsuitable for handling real funds or customer records.",
  },
];
export const services = [
  [
    "Python automation & APIs",
    "For operations teams copying data between tools, I build scheduled imports, API connections and error reports that show which records need attention.",
  ],
  [
    "AI & document processing",
    "For teams reading forms, transcripts or long documents, I build extraction tools that put draft summaries and source material side by side for review.",
  ],
  [
    "Analytics & dashboards",
    "For owners juggling spreadsheets, I clean and combine data, define metrics with you and build dashboards with filters and exportable reports.",
  ],
  [
    "Full-stack development",
    "For founders testing a product or replacing a manual process, I build web apps with user accounts, database-backed APIs and an admin workspace.",
  ],
];
export const steps = [
  ["Understand", "Walk me through a real task and where it slows down."],
  ["Scope", "We agree on users, deliverables, cost and acceptance criteria."],
  [
    "Build",
    "I share working versions at agreed checkpoints for your feedback.",
  ],
  ["Validate", "We test typical inputs, failures and edge cases together."],
  [
    "Deliver",
    "I hand over the code, setup guide and a walkthrough of the system.",
  ],
];
