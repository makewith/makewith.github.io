import { hexagonPoints } from "../hexagon";
import type { WorkSummary } from "../works";

// Pointy-top cells, as in the makewith mark. Works fill the first row and then the middle of the second;
// the dotted cell for what comes next takes the place after them.
const radius = 80;
const stepX = Math.sqrt(3) * radius + 14;
const stepY = 1.5 * radius + 12;
// Rows of two and three cells in turn. In a row of three the cell on the left comes last, so the hive grows to the right first.
const places = Array.from({ length: 8 }, (_, row) =>
  row % 2 === 0
    ? [
        { column: 1, row },
        { column: 2, row },
      ]
    : [
        { column: 1.5, row },
        { column: 2.5, row },
        { column: 0.5, row },
      ],
).flat();
const spare = places[4];
const at = ({ column, row }: { column: number; row: number }) => `translate(${stepX * column},${stepY * row})`;

const corners = hexagonPoints(radius);

// The margin keeps the rounded strokes at the tips inside the picture.
function viewBox(cells: { column: number; row: number }[]) {
  const columns = cells.map((cell) => cell.column);
  const rows = cells.map((cell) => cell.row);
  const left = stepX * (Math.min(...columns) - 0.5) - 4;
  const right = stepX * (Math.max(...columns) + 0.5) + 4;
  const bottom = stepY * Math.max(...rows) + radius + 4;
  return {
    x: Math.floor(left),
    y: -radius - 4,
    width: Math.ceil(right - left),
    height: Math.ceil(bottom + radius + 4),
  };
}

// One size of cell wherever the hive appears, however many cells it has.
const scale = 0.9;

// Hidden from assistive technology and left out of the tab order: whoever places the hive
// names and links the same works in text next to it (WorkShelf, or the rows on the list page).
export default function WorkHive({ works, large = false }: { works: WorkSummary[]; large?: boolean }) {
  const shown = works.slice(0, places.length - 1);
  const next = places[shown.length];
  // With three works the second row would lean to the right, so an empty cell balances it.
  const cells = [...places.slice(0, shown.length + 1), ...(shown.length === 3 ? [spare] : [])];
  const box = viewBox(cells);
  return (
    <svg
      className="hive"
      viewBox={`${box.x} ${box.y} ${box.width} ${box.height}`}
      width={Math.round(box.width * scale * (large ? 1.4 : 1))}
      height={Math.round(box.height * scale * (large ? 1.4 : 1))}
      aria-hidden="true"
    >
      {shown.length === 3 && <polygon className="hive-empty" points={corners} transform={at(spare)} />}
      {shown.map((work, i) => (
        <a key={work.path} href={work.path} tabIndex={-1}>
          <g transform={at(places[i])}>
            <polygon className="hive-cell" points={corners} />
            {work.icon && (
              <image href={work.icon} x="-30" y="-44" width="60" height="60" clipPath="inset(0 round 14px)" />
            )}
            <text className="hive-name" y={work.icon ? 40 : 4}>
              {work.title.replace(/\(.*\)$/, "")}
            </text>
          </g>
        </a>
      ))}
      <g transform={at(next)}>
        <polygon className="hive-next" points={corners} />
        <text className="hive-next-text" y="-6">
          つぎに
        </text>
        <text className="hive-next-text" y="14">
          つくるもの
        </text>
      </g>
    </svg>
  );
}
