import type { ReactNode } from "react";
import { useFrontmatter } from "@void/md";
import SiteFrame from "#src/components/SiteFrame";
import Phrases from "#src/components/Phrases";
import RecordLine from "#src/components/RecordLine";
import Tags from "#src/components/Tags";
import WorkPicture from "#src/components/WorkPicture";
import WorkShelf from "#src/components/WorkShelf";
import WorkStateMark from "#src/components/WorkStateMark";
import { readWork } from "#src/work-frontmatter";
import { works } from "#src/works";
import "../style.css";

export default function WorkLayout({ children }: { children: ReactNode }) {
  const work = readWork(useFrontmatter());
  const self = works.find((w) => w.title === work.title);
  const records = self?.records ?? [];
  const others = works.filter((w) => w !== self).slice(0, 3);
  return (
    <SiteFrame>
      <main>
        <article className="work">
          <nav className="crumbs" aria-label="今いる場所">
            <a href="/made/">つくったもの</a>
            <span aria-hidden="true">/</span>
            <span>{work.title}</span>
          </nav>
          <div className="work-top">
            {work.image && <WorkPicture image={work.image} accent={work.accent} />}
            <div>
              <div className="work-kind">
                <WorkStateMark state={work.state} />
                <Tags tags={work.tags} />
              </div>
              <h1>
                <Phrases text={work.title} />
              </h1>
              {children}
              {work.links.length > 0 && (
                <div className="more-links">
                  {work.links.map((link) => (
                    <a key={link.url} href={link.url} className="more" target="_blank" rel="noreferrer">
                      {link.label} →
                    </a>
                  ))}
                </div>
              )}
              <div className="record-meta">
                <span>つくった人</span>
                <span>
                  {work.author.url ? (
                    <a href={work.author.url} target="_blank" rel="noreferrer">
                      {work.author.name}
                    </a>
                  ) : (
                    work.author.name
                  )}
                </span>
              </div>
            </div>
          </div>
          <section className="work-why">
            <h2>つくり始めたきっかけ</h2>
            <p>{work.why}</p>
          </section>
          {records.length > 0 && (
            <section className="band" id="records">
              <div className="section-head">
                <h2>できるまでの記録</h2>
                <span className="sub">つくってきた順に。</span>
              </div>
              <div className="record-lines">
                {records.map((record) => (
                  <RecordLine key={record.path} record={record} />
                ))}
              </div>
            </section>
          )}
          {others.length > 0 && (
            <section className="band">
              <div className="section-head">
                <h2>ほかのつくったもの</h2>
              </div>
              <WorkShelf works={others} />
            </section>
          )}
        </article>
      </main>
    </SiteFrame>
  );
}
