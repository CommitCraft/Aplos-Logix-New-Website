export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  center = false,
  align,
  light = false,
  titleClassName = "",
}) {
  const isCentered = center || align === "center";

  return (
    <div className={isCentered ? "mx-auto max-w-3xl text-center" : ""}>
      {eyebrow && (
        <p
          className={`text-sm font-bold uppercase tracking-wider ${
            light ? "text-orange-400" : "text-blue-600"
          }`}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className={`mt-3 text-3xl font-black sm:text-4xl ${
          light ? "text-white" : "text-blue-950"
        } ${titleClassName}`}
      >
        {title}{" "}
        {highlight && (
          <span className={light ? "block text-orange-400" : "block text-orange-500"}>
            {highlight}
          </span>
        )}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base leading-7 ${
            light ? "text-blue-100/85" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}