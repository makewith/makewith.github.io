import type { CSSProperties } from "react";
import HexTrim from "./HexTrim";
import Photo from "./Photo";

// A work's picture with its trim, the same on the list and on the work's own page.
export default function WorkPicture({ image, accent }: { image: string; accent?: string }) {
  return (
    <div className="work-picture" style={{ "--accent": accent } as CSSProperties}>
      <Photo src={image} ratio="16 / 10" />
      {accent && <HexTrim />}
    </div>
  );
}
