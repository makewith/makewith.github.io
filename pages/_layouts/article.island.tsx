import type { ReactNode } from "react";
import { useFrontmatter } from "@void/md";
import SiteFrame from "#src/components/SiteFrame";
import RecordMeta from "#src/components/RecordMeta";
import Tags from "#src/components/Tags";
import Phrases from "#src/components/Phrases";
import { readRecord } from "#src/record-frontmatter";
import { works } from "#src/works";
import "../style.css";

// A named layout replaces the root layout, so it brings its own SiteFrame and styles.
export default function ArticleLayout({ children }: { children: ReactNode }) {
  const record = readRecord(useFrontmatter());
  const work = works.find((w) => w.path === record.made);
  return (
    <SiteFrame>
      <main>
        <article className="prose">
          <header className="article-head">
            <h1>
              <Phrases text={record.title} />
            </h1>
            <RecordMeta date={record.date} author={record.author} />
            <Tags tags={record.tags} />
          </header>
          {children}
          <div className="more-links">
            {work && (
              <a href={work.path} className="more">
                つくったもの「{work.title}」へ →
              </a>
            )}
            <a href="/making/" className="more">
              ← つくることの記録の一覧へ
            </a>
          </div>
        </article>
      </main>
    </SiteFrame>
  );
}
