import WorkHive from "#src/components/WorkHive";
import WorkExhibit from "#src/components/WorkExhibit";
import { works } from "#src/works";

export default function WorksPage() {
  return (
    <main>
      <section className="band">
        <div className="made-head">
          <div>
            <h1>つくったもの</h1>
            <p>できたものを、できるまでの記録と一緒に。</p>
            <p>ひとつずつ、巣に並べていきます。</p>
          </div>
          <WorkHive works={works} large />
        </div>
        {works.length > 0 && (
          <div className="exhibits">
            {works.map((work) => (
              <WorkExhibit key={work.path} work={work} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
