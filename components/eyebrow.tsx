/*
  The small uppercase label that sits above section headings, with a short
  orange rule. Inter, weight 600, wide tracking, in orange. Used consistently
  across the light sections.
*/
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={[
        "flex items-center gap-[14px] font-body text-[11px] font-semibold uppercase tracking-[0.32em] text-orange",
        className ?? "",
      ].join(" ")}
    >
      <span aria-hidden="true" className="h-px w-[42px] bg-orange" />
      {children}
    </p>
  );
}
