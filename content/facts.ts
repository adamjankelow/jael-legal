/**
 * Verified biographical facts. Edit dates and names here.
 * Public sentences live in content/copy.ts.
 *
 * TODO: confirm the Israel Bar admission year. null keeps the placeholder line.
 * The portrait is public/portrait.jpg, supplied by Jael.
 */

export type YearMonth = { y: number; m: number };
export type When = YearMonth | { early: number };

export interface TimelineItem {
  id: string;
  start: When;
  end: When | null;
  org: string;
}

export const facts = {
  name: "Jael Tahan",
  brand: "Tahan Legal",
  nameHe: "יעל טהן",
  cityEn: "Tel Aviv",
  linkedin: "https://www.linkedin.com/in/jael-tahan-2707951b4",
  /** TODO: confirm with Jael. */
  barAdmissionYear: null as number | null,
  portraitSrc: "/portrait.jpg",
  /** Starter notes and the privacy notice share this date. */
  published: "2026-11-06",
  timeline: [
    { id: "pan", start: { y: 2026, m: 2 }, end: null, org: "Palo Alto Networks" },
    { id: "cyberark", start: { y: 2025, m: 6 }, end: { y: 2026, m: 2 }, org: "CyberArk" },
    { id: "herzog-associate", start: { y: 2022, m: 5 }, end: { y: 2025, m: 7 }, org: "Herzog" },
    { id: "herzog-clerk", start: { early: 2021 }, end: { y: 2022, m: 5 }, org: "Herzog" },
    { id: "arnon", start: { y: 2020, m: 12 }, end: { y: 2021, m: 1 }, org: "Arnon Segev & Co." },
  ] satisfies TimelineItem[],
  education: [
    {
      id: "llm",
      years: "2019–2020",
      credential: "LL.M., International Corporate Law",
      org: "Tel Aviv University",
    },
    {
      id: "llb",
      years: "2016–2019",
      credential: "LL.B., Global Law",
      org: "Tilburg University",
    },
  ],
};
