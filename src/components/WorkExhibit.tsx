import type { WorkSummary } from "../works";
import AuthorName from "./AuthorName";
import Phrases from "./Phrases";
import Tags from "./Tags";
import WorkPicture from "./WorkPicture";
import WorkStateMark from "./WorkStateMark";

// One work on the list page: its picture beside its maker's words and its latest record.
export default function WorkExhibit({ work }: { work: WorkSummary }) {
  const latest = work.records.at(-1);
  return (
    <article className="exhibit">
      {work.image ? (
        <WorkPicture image={work.image} accent={work.accent} />
      ) : (
        // An empty frame, so the pictures and texts keep alternating sides down the list.
        <div className="work-picture photo" style={{ aspectRatio: "16 / 10" }} aria-hidden="true" />
      )}
      <div>
        <div className="work-kind">
          <WorkStateMark state={work.state} />
          <Tags tags={work.tags.slice(0, 1)} />
        </div>
        <h2 className="record-title">
          <a href={work.path}>
            <Phrases text={work.title} />
          </a>
        </h2>
        <span className="work-by">
          <AuthorName author={work.author} />
        </span>
        <p>{work.why}</p>
        {latest && (
          <div className="exhibit-record">
            <span className="exhibit-label">いちばん新しい記録</span>
            <div className="record-meta">
              <time dateTime={latest.date}>{latest.date.replaceAll("-", ".")}</time>
              <a href={latest.path}>{latest.title}</a>
            </div>
            <a href={`${work.path}#records`} className="more">
              できるまでの記録 {work.records.length}件 →
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
