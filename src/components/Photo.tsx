export default function Photo({
  src,
  alt = "",
  ratio,
  className = "",
}: {
  src: string;
  alt?: string;
  ratio: string;
  className?: string;
}) {
  return (
    <div className={`photo ${className}`} style={{ aspectRatio: ratio }}>
      <img src={src} alt={alt} loading="lazy" />
    </div>
  );
}
