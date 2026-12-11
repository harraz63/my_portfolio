export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-line bg-panel px-3 py-1.5 font-mono text-sm text-ink"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
