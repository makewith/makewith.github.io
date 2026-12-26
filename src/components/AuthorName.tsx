import type { RecordAuthor } from "../record-frontmatter";

// A maker's name, linked to the page they chose for themselves when they gave one.
export default function AuthorName({ author }: { author: RecordAuthor }) {
  return author.url ? (
    <a href={author.url} target="_blank" rel="noreferrer">
      {author.name}
    </a>
  ) : (
    author.name
  );
}
