# Jael Tahan — plan notes for the site

Full research plan (6 November 2026): [Jael Tahan — personal brand & remote legal plan](https://cursor.com/canvas/store-fb2ec342-f517-4e0c-bb26-b04f58b73aa1/9c084f87-a5d2-41da-84e4-31b66c24a62a).

This file is the short version for people editing the site. It is not page copy. Internal planning figures stay in that research plan. Do not copy them onto the site or into this file.

## Current site

One English page. The headline is “Commercial counsel for high-tech companies.” Languages are one line: “Works in English, Hebrew, and Dutch.” Hebrew and Dutch are not separate sites.

Public services, in `content/copy.ts`:

1. **Legal counsel.** A part-time seat for a startup that is not hiring a lawyer full time.
2. **Contracts and IP.** Drafting, negotiation, review, and redlines, including ownership, licensing, and assignment.
3. **Fundraising documents.** A SAFE, a convertible, or other early-round papers.
4. **AI contracts.** Buying AI tools, or putting AI into the company’s own agreements.

The intro states six years of legal experience, as confirmed by Adam. That sits next to the timeline, which runs from early 2021. The page does not say she is admitted in the Netherlands, and it does not discuss Dutch courts.

Under the services, one secondary sentence says she also reviews contracts for individuals, such as employment and freelance agreements. Conflict checks stay off the page.

Cut from the public page so it stays short and speaks to companies: employee-side offer review (it conflicts with acting for the company), the Israel–Netherlands setup as its own offer, the insights notes, and the longer secondary menu. Rental review and talent acquisition stay off the page.

The earlier menu led with AI procurement, then employee-side offer review, commercial redlines, and fractional counsel. Outside counsel is now first, because the page is about being counsel for startups. AI stays, as one service.

## Positioning

Personal brand under her own name, not a firm. Cyber in-house work and Herzog’s Hi-Tech department are the background. She is one counsel. The site does not borrow firm-scale claims (a patent practice, a multi-partner team, certification programmes).

## Compliance

Israel Bar advertising rules (2001) allow practice areas, languages, and Bar membership. The site must not state professional fees, discounts, or amounts. It must not use superlatives or guarantees, testimonials, client names or logos without written consent, pop-ups, or third-party ad banners.

The footer says Jael advises on Israeli law and that the site is general information and not legal advice. Do not add a Dutch-admission disclaimer, and do not claim admission in the Netherlands. Do not use “specialist” or “expert”.

Reading the site does not create a retainer. Contact is email and WhatsApp. Nothing is stored on the site.

Employer names are biography only. They are easy to remove. Publishing a practice site depends on outside-work clearance from her current employer.

## Biography the page uses

Verified, and editable in `content/facts.ts`:

- Legal counsel, Palo Alto Networks, from February 2026.
- Legal counsel, CyberArk, June 2025–February 2026.
- Herzog Hi-Tech: associate May 2022–July 2025; articled clerk from early 2021.
- Paralegal, Arnon Segev & Co., December 2020–January 2021. This month is in the research plan’s verified bio and was not in the short brief. Delete the `arnon` entry if it should not be public.
- LL.M. International Corporate Law, Tel Aviv University, 2019–2020.
- LL.B. Global Law, Tilburg University, 2016–2019. Academic only. Not Dutch admission.
- Co-author, with Yair Geva, of Herzog’s overview of the October 2023 NVCA model-document updates, published 7 December 2023: https://herzoglaw.co.il/en/news-and-insights/overview-of-nvca-documents-updates-october-2023/
- Languages: English, Hebrew, Dutch.
- Place: Tel Aviv. Israel Bar membership is stated. The admission year is still a placeholder.

Cum laude on the LL.M. was only a LinkedIn snippet in the research plan. It is not on the site.

## Open questions

- Israel Bar admission year (`content/facts.ts`, `barAdmissionYear`).
- Palo Alto Networks outside-work clearance, conflicts, and whether the current employer stays in the public bio.
- A commissioned portrait. The hero is a monogram until `portraitSrc` is set. No generated headshot.
- Domain. The build defaults to `https://adamjankelow.github.io/jael-legal/`. A custom domain is a `BASE_PATH=/` change. See the README.
- Public email is office.tahanlegal@gmail.com and WhatsApp is +972 58-770-6324, in `content/contact.ts`. There is no scheduler.
- Confirm cum laude before anyone adds it.
- Do not add talent-acquisition claims unless she confirms them.
- Insurance cover, osek registration, and Bar questions about practising while abroad are for her own advisers. They are not website copy.
- Conflict approach when a company client and a person on the other side of the same matter both ask. The page says she does not act for both sides.
- Rental review stays off the page unless she decides otherwise.
- The timezone sentence assumes Tel Aviv. Edit `content/copy.ts` if she works abroad for a long stretch.
- Launch timing. The research plan looks toward a soft launch before travel around March or April 2027. The site can stay unpublished as a practice offer until clearance and the contact links exist.
