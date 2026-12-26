import type { WorkSummary } from "../works";
import WorkStateMark from "./WorkStateMark";

// One work on one line, for the home page, where the records stay the main thing.
export default function WorkLine({ work }: { work: WorkSummary }) {
  return (
    <article className="work-line">
      {work.icon ? <img src={work.icon} alt="" width="36" height="36" loading="lazy" /> : <span />}
      <h3 className="record-title">
        <a href={work.path}>{work.title}</a>
      </h3>
      <p>{work.tagline}</p>
      <WorkStateMark state={work.state} />
      <span className="work-by">{work.author.name}</span>
    </article>
  );
}
