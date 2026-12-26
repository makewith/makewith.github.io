import { describe, expect, it } from "vite-plus/test";
import { readWork, workProblems } from "./work-frontmatter";

const valid = { layout: "work", title: "t", date: "2026-11-11", author: "honbin", why: "w", state: "ongoing" };

describe("workProblems", () => {
  it("accepts a complete work", () => {
    const links = [{ label: "l", url: "https://example.com/" }];
    expect(workProblems({ ...valid, authorUrl: "https://honb.in", image: "/images/a.png", links })).toEqual([]);
  });

  it("requires layout: work, a title, a date, an author, the maker's words, and a state", () => {
    expect(workProblems({})).toEqual([
      '"layout: work"',
      '"title"',
      'a "date" as YYYY-MM-DD',
      '"author"',
      '"why"',
      'a "state" of ongoing or settled',
    ]);
  });

  it.each(["done", "", 1, "toString"])("rejects state %j", (state) => {
    expect(workProblems({ ...valid, state })).toEqual(['a "state" of ongoing or settled']);
  });

  it.each([
    ["a single link", { label: "l", url: "https://example.com/" }],
    ["a link without a label", [{ url: "https://example.com/" }]],
    ["a link that is not http(s)", [{ label: "l", url: "javascript:alert(1)" }]],
    ["a list of text", ["https://example.com/"]],
  ])("rejects %s", (_, links) => {
    expect(workProblems({ ...valid, links })).toEqual(['"links" as a list of a label and an http(s) url']);
  });

  it("rejects an accent that is not a #rrggbb colour", () => {
    expect(workProblems({ ...valid, accent: "coral" })).toEqual(['an "accent" as a #rrggbb colour']);
    expect(workProblems({ ...valid, accent: "#EA6C4A" })).toEqual([]);
  });

  it("rejects an icon from another host", () => {
    expect(workProblems({ ...valid, icon: "https://example.com/a.png" })).toEqual(['an "icon" under /images/']);
  });

  it("rejects an image from another host", () => {
    expect(workProblems({ ...valid, image: "https://example.com/a.png" })).toEqual(['an "image" under /images/']);
  });
});

describe("readWork", () => {
  it("reads the fields the list and the work page show", () => {
    const links = [{ label: "l", url: "https://example.com/" }];
    expect(readWork({ ...valid, state: "settled", links, tags: ["a"] })).toEqual({
      title: "t",
      date: "2026-11-11",
      author: { name: "honbin", url: undefined },
      why: "w",
      description: "",
      state: "settled",
      links,
      tags: ["a"],
      image: undefined,
      icon: undefined,
      tagline: "",
      accent: undefined,
    });
  });
});
