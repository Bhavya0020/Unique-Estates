export function PropertyCard({
  src,
  label,
  index,
}: {
  src: string;
  label: string;
  index: number;
}) {
  return (
    <div
      className="vcard photo rv"
      style={{ "--d": (index % 4) * 70 + "ms" } as React.CSSProperties}
    >
      <img src={src} alt={label} loading="lazy" />
      <span className="cap">
        <b>{label}</b>
        <small>Stock photo</small>
      </span>
    </div>
  );
}
