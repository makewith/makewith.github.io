import type { RecordSummary } from "../records";
import Phrases from "./Phrases";
import RecordMeta from "./RecordMeta";
import Tags from "./Tags";

// A record as one line of text, where a list should stay quiet: the home page and a work's page.
export default function RecordLine({ record }: { record: RecordSummary }) {
  return (
    <article className="record-line">
      <RecordMeta date={record.date} author={record.author} />
      <div>
        <h3 className="record-title">
          <a href={record.path}>
            <Phrases text={record.title} />
          </a>
        </h3>
        <Tags tags={record.tags} />
      </div>
    </article>
  );
}
