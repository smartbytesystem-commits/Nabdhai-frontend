export default function TitledItems({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={`${i}-${item.title}`}>
          <p className="font-semibold text-gray-900">{item.title}</p>
          <p className="mt-0.5 text-sm leading-relaxed text-gray-600">
            {item.description}
          </p>
        </li>
      ))}
    </ul>
  );
}
