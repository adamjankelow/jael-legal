/**
 * Public English copy. Edit this file for wording.
 * Dates, employers, and the portrait path live in content/facts.ts.
 * Email and WhatsApp live in content/contact.ts.
 */

export const copy = {
  meta: {
    title: "Tahan Legal — Commercial counsel for high-tech companies",
    description:
      "Outside commercial counsel for high-tech companies, on a monthly retainer or for scoped projects. Vendor and customer contracts, and the questions that come up around them. Works in English, Hebrew, and Dutch.",
  },
  nav: {
    services: "Services",
    experience: "Experience",
    contact: "Contact",
    email: "Email",
    whatsapp: "WhatsApp",
  },
  hero: {
    eyebrow: "Remote · Israel Bar",
    title: "Commercial counsel for high-tech companies.",
    lede: "Jael Tahan works on a monthly retainer or for scoped projects, handling vendor and customer contracts and the questions that come up around them. Tahan Legal sits between big law and hiring a lawyer full time, for companies that need the legal help.",
    languages: "Works in English, Hebrew, and Dutch.",
  },
  who: {
    title: "No two startups need the same legal support.",
    paragraphs: [
      "Growing tech companies deal with commercial contracts all the time: a vendor agreement to review, a customer deal to close, a draft that should be checked before it goes out. She works mainly on a monthly retainer, and also for scoped projects, with the scope agreed before the work starts.",
      "Jael practised commercial law at Herzog Fox & Neeman, then worked in-house at CyberArk and Palo Alto Networks.",
      "The work is remote. She is admitted in Israel.",
    ],
  },
  services: {
    title: "What she does",
    lede: "Available on a monthly retainer or for scoped projects.",
    items: [
      {
        id: "vendors",
        title: "Vendor contracts",
        text: "Review and negotiation of agreements with suppliers and service providers, so the terms are clear and workable. This includes MSAs, statements of work, order forms, SaaS agreements, NDAs, AI addendums, referral agreements, reseller agreements, and DPAs where they are part of a commercial deal.",
      },
      {
        id: "customers",
        title: "Customer contracts",
        text: "Support on customer deals, from the other side's draft through to terms the company can sign. This includes MSAs, SaaS terms, EULAs, order forms, statements of work, PSAs, consultant agreements, NDAs, and DPAs.",
      },
      {
        id: "templates",
        title: "Contract templates",
        text: "Templates your team can reuse, either provided ready to use or drafted for the way your company does business.",
      },
      {
        id: "questions",
        title: "Questions and AI-generated content",
        text: "A sounding board for everyday commercial questions, and a careful check of AI-generated content before it is relied on or sent.",
      },
    ],
  },
  how: {
    title: "How it works",
    lede: "A monthly retainer is based on scope and expected monthly hours, agreed before work starts, and turnaround follows the SLA set for that retainer. Scoped projects are agreed the same way, based on the work.",
    steps: [
      {
        title: "Get in touch",
        text: "Message on WhatsApp or email with the startup you work for and the kind of help you need.",
      },
      {
        title: "Introduction call",
        text: "We schedule a call to see if we are a good match.",
      },
      {
        title: "Agree the work",
        text: "If it is a match, we agree a monthly retainer or a scoped arrangement, based on the work and the availability you need.",
      },
      {
        title: "Send requests",
        text: "Once we are working together, send requests by email. Ongoing retainer requests are handled within the turnaround set out in the SLA.",
      },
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
    linkedin: "LinkedIn",
    barYearPending: "Member of the Israel Bar.",
    barYearKnown: "Member of the Israel Bar, admitted in {year}.",
  },
  contact: {
    title: "Contact",
    lede: "Email or WhatsApp with the startup you work for and the kind of assistance you are looking for. Please do not send confidential papers until it is agreed that Jael will act.",
    newTab: "opens in a new tab",
    timezone: "The work is remote. Say if you are writing from another time zone.",
    noForm: "This page has no form, and the site does not store messages.",
  },
  portrait: {
    alt: "Jael Tahan",
  },
  footer: {
    disclaimer: "The contents of this site are general information and not legal advice.",
    privacy: "Privacy",
    location: "Remote",
  },
  privacy: {
    title: "Privacy notice",
    description: "Privacy notice for the Tahan Legal website. A static site, with no stored forms and no analytics cookies.",
    updatedLabel: "Updated",
    updated: "20 December 2026",
    paragraphs: [
      "This notice describes this website only. It is general information about the site, not legal advice.",
      "The site is published by Jael Tahan. The pages are static files hosted on GitHub Pages. There is no account, no mailing list, and no form, because the site does not ask you to type anything into it.",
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
