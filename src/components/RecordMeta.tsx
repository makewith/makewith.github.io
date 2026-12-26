import type { RecordAuthor } from "../record-frontmatter";
import AuthorName from "./AuthorName";

export default function RecordMeta({ date, author }: { date: string; author: RecordAuthor }) {
  return (
    <div className="record-meta">
      <time dateTime={date}>{date.replaceAll("-", ".")}</time>
      <span>
        <AuthorName author={author} />
      </span>
    </div>
  );
}
