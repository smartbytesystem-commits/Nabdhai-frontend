export default function BulletList({ items, className = "" }) {
  return (
    <ul
      className={`list-disc space-y-1.5 ps-5 text-sm leading-relaxed ${className}`}
    >
      {items.map((item, i) => (
        <li key={`${i}-${item}`}>{item}</li>
      ))}
    </ul>
  );
}
