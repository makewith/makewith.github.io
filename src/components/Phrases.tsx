import { Fragment } from "react";
import { loadDefaultJapaneseParser } from "budoux";

const parser = loadDefaultJapaneseParser();

// Safari ignores `word-break: auto-phrase`, so the phrase breaks are computed here and marked with <wbr>;
// the CSS sets `word-break: keep-all` so lines break only at these marks (and at spaces).
export default function Phrases({ text }: { text: string }) {
  return (
    <>
      {parser.parse(text).map((phrase, i) => (
        <Fragment key={i}>
          {i > 0 && <wbr />}
          {phrase}
        </Fragment>
      ))}
    </>
  );
}
