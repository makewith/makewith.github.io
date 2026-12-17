import type { CSSProperties } from "react";
import Photo from "#src/components/Photo";
import RecordRow from "#src/components/RecordRow";
import RecordText from "#src/components/RecordText";
import { records } from "#src/records";
import { placeImage, taglineLines } from "#src/site";

const [latest] = records;
// Only a record with a photo gets the large two-column slot; without one,
// the larger heading alone set it apart too little to be worth the gap.
const featured = latest?.image ? latest : undefined;
const listed = records.slice(featured ? 1 : 0, 4);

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

      {latest && (
        <section className="band">
          <div className="section-head">
            <h2>つくることの記録</h2>
            <span className="sub">完成したものだけでなく、つくっている途中のことも。</span>
          </div>
          {featured?.image && (
            <div className="feature">
              <Photo src={featured.image} ratio="16 / 9" />
              <div className="feature-body">
                <RecordText record={featured} heading="h3" />
              </div>
            </div>
          )}
          {listed.length > 0 && (
            <div className="rows">
              {listed.map((record) => (
                <RecordRow key={record.path} record={record} heading="h3" />
              ))}
            </div>
          )}
          {records.length > 1 && (
            <a href="/making/" className="more">
              つくることの記録の一覧へ →
            </a>
          )}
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
