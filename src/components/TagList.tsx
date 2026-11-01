export default function TagList({
  tags,
  className = "",
}: {
  tags: string[];
  className?: string;
}) {
  if (tags.length === 0) return null;

  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full bg-ink/[0.06] px-2 py-0.5 font-mono text-[11px] text-ink/70"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
