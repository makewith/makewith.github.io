// The corners of a pointy-top hexagon around the origin, as an SVG points list.
export function hexagonPoints(radius: number): string {
  return [0, 1, 2, 3, 4, 5]
    .map((i) => {
      const angle = (Math.PI / 3) * i - Math.PI / 2;
      return `${(radius * Math.cos(angle)).toFixed(2)},${(radius * Math.sin(angle)).toFixed(2)}`;
    })
    .join(" ");
}
