import type { WorkSummary } from "../works";
import WorkHive from "./WorkHive";
import WorkLine from "./WorkLine";

// The hive is hidden from assistive technology, so every work in it has to be named and linked in the list beside it.
// Drawing both from one array here is what keeps that true.
export default function WorkShelf({ works }: { works: WorkSummary[] }) {
  return (
    <div className="made-home">
      <div>
        <div className="work-lines">
          {works.map((work) => (
            <WorkLine key={work.path} work={work} />
          ))}
        </div>
        <a href="/made/" className="more">
          つくったものの一覧へ →
        </a>
      </div>
      <WorkHive works={works} />
    </div>
  );
}
