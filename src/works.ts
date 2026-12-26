import pages from "@void/md/pages";
import { records, type RecordSummary } from "./records";
import { readWork, workProblems, type WorkFields } from "./work-frontmatter";

export interface WorkSummary extends WorkFields {
  path: string;
  // Records that name this work in their "made", oldest first, so they read as the way to the work.
  records: RecordSummary[];
}

const workPages = pages.filter((page) => page.path.startsWith("/made/"));

const problems = workPages.flatMap((page) => {
  const found = workProblems(page.frontmatter);
  return found.length > 0 ? [`${page.path}: ${found.join(", ")}`] : [];
});
if (problems.length > 0) {
  throw new Error(`Fix the frontmatter of these works:\n${problems.join("\n")}`);
}

const paths = new Set(workPages.map((page) => `${page.path}/`));
const strays = records.filter((record) => record.made !== undefined && !paths.has(record.made));
if (strays.length > 0) {
  throw new Error(
    `These records name a work that does not exist:\n${strays.map((r) => `${r.path}: ${r.made}`).join("\n")}`,
  );
}

// Newest first. Works are never ranked: the order says nothing about how good or popular one is.
export const works: WorkSummary[] = workPages
  .map((page) => {
    const path = `${page.path}/`;
    return {
      path,
      ...readWork(page.frontmatter),
      records: records.filter((record) => record.made === path).reverse(),
    };
  })
  .sort((a, b) => b.date.localeCompare(a.date));

// The work layout knows only its page's frontmatter, not its path, so it finds itself by title.
const titles = works.map((work) => work.title);
const repeated = titles.filter((title, i) => titles.indexOf(title) !== i);
if (repeated.length > 0) {
  throw new Error(`These work titles are used more than once: ${repeated.join(", ")}`);
}
