/**
 * Public English copy. Edit this file for wording.
 * Dates, employers, and the portrait path live in content/facts.ts.
 * Email and WhatsApp live in content/contact.ts.
 */

export const copy = {
  meta: {
    title: "Tahan Legal — Commercial counsel for high-tech companies",
    description:
      "Israeli lawyer in Tel Aviv. Her work centres on cybersecurity, AI and technology startups. Works in English, Hebrew, and Dutch.",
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
    lede: "Jael Tahan is an Israeli lawyer with six years of legal experience. Her work centres on cybersecurity, AI and technology startups: drafting and negotiating commercial contracts, protecting IP, and acting as legal counsel as companies grow.",
    languages: "Works in English, Hebrew, and Dutch.",
  },
  who: {
    title: "Startups and the teams building them.",
    paragraphs: [
      "She works mainly with founders and technology companies that need contracts drafted or negotiated, intellectual property kept in the company, and a lawyer for the commercial questions that come up as they grow.",
      "The work is remote, from Tel Aviv. She is admitted in Israel. The scope is written down before it starts.",
    ],
  },
  services: {
    title: "What she does",
    lede: "Four kinds of work. Each one is agreed in writing before it starts.",
    also: "She also reviews contracts for individuals, such as an employment agreement, a freelance or consulting contract, or another personal contract, before signing.",
    items: [
      {
        id: "counsel",
        title: "Legal counsel",
        text: "A part-time seat for a startup that is not hiring a lawyer full time. Commercial contracts, IP questions, and the next draft, read by the person who read the last one. Not round-the-clock cover, and not a full legal department.",
      },
      {
        id: "contracts",
        title: "Contracts and IP",
        text: "Drafting and negotiation of customer, vendor, SaaS, and partnership agreements, including ownership, licensing, and assignment of intellectual property. Also a review and redline when the other side has sent the paper.",
      },
      {
        id: "fundraising",
        title: "Fundraising documents",
        text: "A reading of a SAFE, a convertible, or other early-round papers, and a plain explanation of what that draft does. Not counsel on a late-stage venture round, and not tax structuring.",
      },
      {
        id: "ai",
        title: "AI contracts",
        text: "For companies buying AI tools, or putting AI into their own agreements. Training rights, output ownership, confidentiality, and liability, drafted or marked up in the contract. Not a build of the system, and not a certificate.",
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
