import { hexagonPoints } from "../hexagon";

// Faint cells running off the top right corner of a work's picture, one of them dotted like the hive's
// place for what comes next. Drawn over the picture so the image file stays as it is.
// The group is placed in the picture frame's own 16:10 box, right of the centred icon and name.
const points = hexagonPoints(38);
const cells = [
  { x: 60, y: 50 },
  { x: 132, y: 50 },
  { x: 96, y: 112, dotted: true },
  { x: 132, y: 174 },
];

export default function HexTrim() {
  return (
    <svg className="hex-trim" viewBox="0 0 1024 640" aria-hidden="true">
      <g transform="translate(768,-81) scale(1.917)">
        {cells.map((cell) => (
          <polygon
            key={`${cell.x},${cell.y}`}
            className={cell.dotted ? "hex-trim-dotted" : undefined}
            points={points}
            transform={`translate(${cell.x},${cell.y})`}
          />
        ))}
      </g>
    </svg>
  );
}
