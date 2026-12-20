/**
 * Public English copy. Edit this file for wording.
 * Dates, employers, and the portrait path live in content/facts.ts.
 * Email and WhatsApp live in content/contact.ts.
 */

export const copy = {
  meta: {
    title: "Tahan Legal — Commercial counsel for high-tech companies",
    description:
      "Commercial in-house assistance for high-tech companies, on a retainer basis. Jael Tahan manages commercial contracts and makes sure the company's interests are protected. Works in English, Hebrew, and Dutch.",
  },
  nav: {
    services: "Services",
    experience: "Experience",
    contact: "Contact",
    email: "Email",
    whatsapp: "WhatsApp",
  },
  hero: {
    eyebrow: "Tel Aviv · Israel Bar",
    title: "Commercial counsel for high-tech companies.",
    lede: "Jael Tahan provides commercial in-house assistance to high-tech companies, on a retainer basis. She manages commercial contracts and makes sure the company's interests are protected. It sits between a big firm that bills by the hour and hiring a lawyer full time.",
    languages: "Works in English, Hebrew, and Dutch.",
  },
  who: {
    title: "Startups and the teams building them.",
    paragraphs: [
      "She works with founders and technology companies that want ongoing commercial support without hiring a lawyer full time. The work is managing commercial contracts and making sure the company's interests are protected.",
      "Jael is originally from the Netherlands. She studied Global Law at Tilburg Law School, focused on technological innovation and globalization, then moved to Israel for a master's in International Corporate Law specializing in startup law. While living here she sat the Israeli bar exams in Hebrew, and finished an internship in the high-tech department at Herzog Fox & Neeman, representing startups in corporate and commercial matters. After passing the bar in Hebrew, she returned to the firm as a lawyer and focused on commercial law, including master services agreements, AI terms, reseller agreements, and referral agreements. She later moved in-house to CyberArk and then Palo Alto Networks, supporting technology procurement.",
      "The work is remote, from Tel Aviv. She is admitted in Israel. The scope is written down before it starts.",
    ],
  },
  services: {
    title: "What she does",
    lede: "Commercial in-house assistance, on a retainer basis. Each piece of work is agreed in writing before it starts.",
    items: [
      {
        id: "vendors",
        title: "Commercial engagements with vendors",
        text: "Reviewing and negotiating the contracts a company signs with its vendors, so the terms are clear and the company's interests are protected.",
      },
      {
        id: "customers",
        title: "Customer engagements",
        text: "Handling customer contracts, from review through negotiation, so deals can close on terms that work for the company.",
      },
      {
        id: "questions",
        title: "General questions and AI-generated content",
        text: "A place to bring everyday commercial questions, and to have AI-generated content checked before it is used or sent.",
      },
    ],
  },
  how: {
    title: "How it works",
    steps: [
      "Email or WhatsApp with the document, or a short description of it.",
      "Jael replies on whether she can act, and on what the work includes. If she cannot act, she says so.",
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
    title: "Contact",
    lede: "Email or WhatsApp. Send the document, or a short description of it. Do not send confidential papers until it is agreed that Jael will act.",
    newTab: "opens in a new tab",
    timezone: "Based in Tel Aviv, on Israel Time. Say if you are writing from another time zone.",
    noForm: "This page has no form, and the site does not store messages.",
  },
  portrait: {
    alt: "Jael Tahan",
  },
  footer: {
    disclaimer:
      "Jael Tahan advises on Israeli law. The contents of this site are general information and not legal advice.",
    privacy: "Privacy",
    location: "Tel Aviv",
  },
  privacy: {
    title: "Privacy notice",
    description: "Privacy notice for the Tahan Legal website. A static site, with no stored forms and no analytics cookies.",
    updatedLabel: "Updated",
    updated: "10 December 2026",
    paragraphs: [
      "This notice describes this website only. It is general information about the site, not legal advice.",
      "The site is published by Jael Tahan, Tel Aviv. The pages are static files hosted on GitHub Pages. There is no account, no mailing list, and no form, because the site does not ask you to type anything into it.",
      "This version does not use advertising trackers and does not set analytics cookies. It does not sell personal data.",
      "Email and WhatsApp are run by their own providers. If you use them, that provider receives what you send, and Jael receives it so she can reply.",
      "GitHub Pages may record technical data, such as an IP address, under GitHub’s own terms. Messages are kept as needed to answer them and, if an engagement follows, for professional record-keeping.",
      "A question about this notice can be sent to office.tahanlegal@gmail.com. If this notice changes, the date above will change.",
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
