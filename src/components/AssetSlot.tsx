export default function AssetSlot({
  file,
  ratio = "4/3",
  label,
  brief,
  tone = "paper",
  className = "",
}: {
  file: string;
  ratio?: string;
  label: string;
  brief: string;
  tone?: "paper" | "forest" | "blueprint" | "terminal" | "dark";
  className?: string;
}) {
  return (
    <div
      className={`asset-slot tone-${tone} ${className}`}
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={`Awaiting ${file}: ${brief}`}
    >
      <span className="slot-corner tl" aria-hidden="true" />
      <span className="slot-corner tr" aria-hidden="true" />
      <span className="slot-corner bl" aria-hidden="true" />
      <span className="slot-corner br" aria-hidden="true" />
      <div className="slot-inner">
        <span className="slot-kicker">{label}</span>
        <code className="slot-filename">public/assets/{file}</code>
        <p className="slot-brief">{brief}</p>
        <span className="slot-ratio">Ratio {ratio} · Add file to populate automatically</span>
      </div>
    </div>
  );
}
