interface SectionHeaderProps {
  tag: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  titleClass?: string;
}

export default function SectionHeader({
  tag,
  title,
  subtitle,
  align = "center",
  titleClass = "",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-3 mb-14 ${alignClass}`}>
      <span className="inline-block text-[#00E5FF] text-xs font-semibold uppercase tracking-[0.2em]">
        {tag}
      </span>
      <h2
        className={`font-display font-bold text-white leading-tight tracking-tight text-3xl md:text-4xl lg:text-5xl ${titleClass}`}
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {subtitle && (
        <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-2xl mt-1">
          {subtitle}
        </p>
      )}
    </div>
  );
}
