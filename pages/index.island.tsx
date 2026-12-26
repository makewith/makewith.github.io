import type { CSSProperties } from "react";
import RecordLine from "#src/components/RecordLine";
import WorkShelf from "#src/components/WorkShelf";
import { records } from "#src/records";
import { works } from "#src/works";
import { placeImage, taglineLines } from "#src/site";

const listed = records.slice(0, 4);

export default function HomePage() {
  return (
    <main>
      <section className="hero" style={{ "--hero-image": `url(${placeImage})` } as CSSProperties}>
        <div className="hero-text">
          <h1>
            {taglineLines[0]}
            <br />
            {taglineLines[1]}
          </h1>
          <div className="lead">
            <p>
              <span className="phrase">何かをつくりたい。</span>
              <span className="phrase">少しずつ、つくっている。</span>
            </p>
            <p>ときには、つくれない時期もある。</p>
            <p>
              <span className="phrase">それぞれのペースで、</span>
              <span className="phrase">つくり続けられる場所に。</span>
            </p>
          </div>
        </div>
      </section>

      {listed.length > 0 && (
        <section className="band">
          <div className="section-head">
            <h2>つくることの記録</h2>
            <span className="sub">完成したものだけでなく、つくっている途中のことも。</span>
          </div>
          <div className="record-lines">
            {listed.map((record) => (
              <RecordLine key={record.path} record={record} />
            ))}
          </div>
          <a href="/making/" className="more">
            つくることの記録の一覧へ →
          </a>
        </section>
      )}

      {works.length > 0 && (
        <section className="band">
          <div className="section-head">
            <h2>つくったもの</h2>
            <span className="sub">できたものを、できるまでの記録と一緒に。</span>
          </div>
          <WorkShelf works={works.slice(0, 3)} />
        </section>
      )}

      <section className="band return">
        <div className="return-body">
          <h2>つくれていないときにも、戻ってこられる。</h2>
          <p>毎日つくり続けなくてもいい。成果を見せられなくてもいい。</p>
          <p>ひとりで続けることも、誰かと出会うことも、ここからまた始められる。</p>
          <p>そんな場所にしていきたいと思っています。</p>
          <a href="/about/" className="more">
            makewith について →
          </a>
        </div>
      </section>
    </main>
  );
}
