/**
 * Public English copy. Edit this file for wording.
 * Dates, employers, and the portrait path live in content/facts.ts.
 * Email, WhatsApp, and the scheduler live in content/contact.ts.
 */

export const copy = {
  meta: {
    title: "Jael Tahan — Commercial counsel for high-tech companies",
    description:
      "Israeli commercial lawyer in Tel Aviv. Outside counsel for startups and technology companies. Works in English, Hebrew, and Dutch.",
  },
  nav: {
    services: "Services",
    experience: "Experience",
    contact: "Contact",
    write: "Write",
  },
  hero: {
    eyebrow: "Tel Aviv · Israel Bar",
    title: "Commercial counsel for high-tech companies.",
    lede: "Jael Tahan is an Israeli lawyer with in-house experience in cyber security. She acts as outside counsel for startups and technology companies.",
    languages: "Works in English, Hebrew, and Dutch.",
    cta: "Write to Jael",
  },
  who: {
    title: "For companies that need a lawyer, not a legal department.",
    paragraphs: [
      "She works with technology companies on the commercial papers that come up week to week: a customer or vendor contract, the documents around a hire, a financing, or an AI tool the team wants to buy.",
      "The work is remote, from Tel Aviv. The scope is written down before it starts. She is admitted in Israel. She is not a Dutch advocaat, and she does not appear in Dutch courts. A question of Dutch law goes to a lawyer admitted in the Netherlands.",
    ],
  },
  services: {
    title: "What she does",
    lede: "Four ways to work together. The scope of each one is agreed in writing before the work starts.",
    items: [
      {
        id: "counsel",
        title: "Outside counsel",
        text: "A part-time legal seat for a startup that is not hiring a lawyer full time. A monthly rhythm for contracts, routine commercial questions, and continuity from one draft to the next. Not round-the-clock cover, and not a substitute for a full legal department.",
      },
      {
        id: "contracts",
        title: "Commercial contracts",
        text: "A marked draft and a plain note on one agreement: customer, vendor, SaaS, NDA, or partnership. Hiring papers can sit in the same scope — an offer, a contractor agreement, confidentiality, and an assignment of intellectual property.",
      },
      {
        id: "fundraising",
        title: "Fundraising documents",
        text: "A reading of a SAFE, a convertible, or other early-round papers, and a plain explanation of what that draft does. Not counsel on a late-stage venture round, and not tax structuring.",
      },
      {
        id: "ai",
        title: "AI procurement",
        text: "For a company buying an AI tool. A marked copy of the vendor’s terms and a short note on training rights, outputs, confidentiality, liability, privacy, and the duties the draft places on the buyer. Not a build of the system, and not a certificate.",
      },
    ],
  },
  how: {
    title: "How it works",
    steps: [
      "Send the document, or a short description of it.",
      "Jael replies on whether she can act, and on what the work includes. If she cannot act, she says so. She does not act for both sides of the same matter.",
      "The scope is agreed in writing before the work starts.",
    ],
  },
  experience: {
    title: "Experience",
    roles: {
      pan: "Legal counsel",
      cyberark: "Legal counsel",
      "herzog-associate": "Associate, Hi-Tech department",
      "herzog-clerk": "Articled clerk, Hi-Tech department",
      arnon: "Paralegal",
    },
    present: "present",
    educationTitle: "Education",
    writingTitle: "A public note",
    publicationBefore: "Co-author, with Yair Geva, of Herzog’s ",
    publicationLink: "overview of the October 2023 NVCA model-document updates",
    publicationAfter: ", published 7 December 2023.",
    barYearPending: "Member of the Israel Bar. Admission year to be added.",
    barYearKnown: "Member of the Israel Bar, admitted in {year}.",
  },
  contact: {
    title: "Write",
    lede: "Send the document, or a short description of it. Do not send confidential papers until it is agreed that Jael will act.",
    schedule: "Schedule a conversation",
    scheduleReady: "Open the scheduler",
    scheduleMissing: "A scheduling link will be added here.",
    whatsapp: "WhatsApp",
    whatsappMissing: "A WhatsApp number will be added here.",
    email: "Email",
    emailMissing: "An email address will be added here.",
    newTab: "opens in a new tab",
    timezone: "Based in Tel Aviv, on Israel Time. Say if you are writing from another time zone.",
    noForm: "This page has no form, and the site does not store messages.",
  },
  portrait: {
    caption: "Photograph to follow",
    alt: "Portrait of Jael Tahan",
  },
  footer: {
    disclaimer:
      "Jael Tahan advises on Israeli law. She is not admitted as a Dutch advocaat. The contents of this site are general information and not legal advice.",
    privacy: "Privacy",
    location: "Tel Aviv",
  },
  privacy: {
    title: "Privacy notice",
    description: "Privacy notice for the website of Jael Tahan. A static site, with no stored forms and no analytics cookies.",
    updatedLabel: "Updated",
    updated: "10 December 2026",
    paragraphs: [
      "This notice describes this website only. It is general information about the site, not legal advice.",
      "The site is published by Jael Tahan, Tel Aviv. The pages are static files hosted on GitHub Pages. There is no account, no mailing list, and no form, because the site does not ask you to type anything into it.",
      "This version does not use advertising trackers and does not set analytics cookies. It does not sell personal data.",
      "Email, WhatsApp, and any scheduling page are run by their own providers. If you use them, that provider receives what you send, and Jael receives it so she can reply.",
      "GitHub Pages may record technical data, such as an IP address, under GitHub’s own terms. Messages are kept as needed to answer them and, if an engagement follows, for professional record-keeping.",
      "A question about this notice can go to the email address in the contact section once that address is published. If this notice changes, the date above will change.",
    ],
  },
  notFound: {
    title: "This page is not on the site",
    lede: "The address does not match a page.",
    home: "Back to the front page",
  },
  ui: {
    skip: "Skip to content",
    primary: "On this page",
  },
} as const;
