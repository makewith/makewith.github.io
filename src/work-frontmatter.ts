// Reading and checking one work (a page under /made/). Kept apart from
// works.ts for the same reasons as record-frontmatter.ts.

import { formatRecordDate, isRecordDate, toTags, toText, type RecordAuthor } from "./record-frontmatter";

// A work is shown whether or not it is finished, so the state says only
// whether its maker is still working on it.
export const workStates = { ongoing: "いまも つくっている", settled: "ひと区切り" } as const;
export type WorkState = keyof typeof workStates;

export interface WorkLink {
  label: string;
  url: string;
}

export interface WorkFields {
  title: string;
  date: string;
  author: RecordAuthor;
  // The maker's own words on why they made it; the list leads with this rather than a feature summary.
  why: string;
  description: string;
  state: WorkState;
  links: WorkLink[];
  tags: string[];
  image?: string;
  // A square mark and one short line, for the places that show a work small.
  icon?: string;
  tagline: string;
  // The work's own colour, for the faint cells drawn over the top right corner of its picture.
  // Only for a picture that leaves that corner clear; without an accent the picture stays plain.
  accent?: string;
}

const isColour = (value: unknown): value is string => typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
const isState = (value: unknown): value is WorkState => typeof value === "string" && Object.hasOwn(workStates, value);

const isLink = (value: unknown): value is WorkLink => {
  if (typeof value !== "object" || value === null) return false;
  const { label, url } = value as Record<string, unknown>;
  return typeof label === "string" && label !== "" && typeof url === "string" && /^https?:\/\//.test(url);
};

export function readWork(frontmatter: Record<string, unknown>): WorkFields {
  const { authorUrl, image, icon, state, links, accent } = frontmatter;
  return {
    title: toText(frontmatter.title),
    date: formatRecordDate(frontmatter.date),
    author: { name: toText(frontmatter.author), url: typeof authorUrl === "string" ? authorUrl : undefined },
    why: toText(frontmatter.why),
    description: toText(frontmatter.description),
    state: isState(state) ? state : "ongoing",
    links: Array.isArray(links) ? links.filter(isLink) : [],
    tags: toTags(frontmatter.tags),
    image: typeof image === "string" ? image : undefined,
    icon: typeof icon === "string" ? icon : undefined,
    tagline: toText(frontmatter.tagline),
    accent: isColour(accent) ? accent : undefined,
  };
}

// works.ts fails the build when any of these are found.
export function workProblems(frontmatter: Record<string, unknown>): string[] {
  const problems = [];
  if (frontmatter.layout !== "work") problems.push('"layout: work"');
  if (typeof frontmatter.title !== "string" || frontmatter.title === "") problems.push('"title"');
  if (!isRecordDate(frontmatter.date)) problems.push('a "date" as YYYY-MM-DD');
  if (typeof frontmatter.author !== "string" || frontmatter.author === "") problems.push('"author"');
  if (typeof frontmatter.why !== "string" || frontmatter.why === "") problems.push('"why"');
  if (!isState(frontmatter.state)) problems.push(`a "state" of ${Object.keys(workStates).join(" or ")}`);
  const { description, tagline, authorUrl, image, icon, links, accent } = frontmatter;
  if (description != null && typeof description !== "string") problems.push('a text "description"');
  if (tagline != null && typeof tagline !== "string") problems.push('a text "tagline"');
  if (authorUrl != null && (typeof authorUrl !== "string" || !/^https?:\/\//.test(authorUrl))) {
    problems.push('an http(s) "authorUrl"');
  }
  if (image != null && (typeof image !== "string" || !image.startsWith("/images/"))) {
    problems.push('an "image" under /images/');
  }
  if (icon != null && (typeof icon !== "string" || !icon.startsWith("/images/"))) {
    problems.push('an "icon" under /images/');
  }
  if (accent != null && !isColour(accent)) problems.push('an "accent" as a #rrggbb colour');
  if (links != null && !(Array.isArray(links) && links.every(isLink))) {
    problems.push('"links" as a list of a label and an http(s) url');
  }
  return problems;
}
