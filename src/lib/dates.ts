import type { When } from "../../content/facts";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function formatWhen(value: When): string {
  if ("early" in value) return `Early ${value.early}`;
  return `${months[value.m - 1]} ${value.y}`;
}

export function formatRange(start: When, end: When | null, present: string): string {
  return `${formatWhen(start)} – ${end ? formatWhen(end) : present}`;
}
