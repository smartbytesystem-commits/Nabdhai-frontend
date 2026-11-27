export default function Input({ label, id, ...props }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1 block text-sm font-semibold text-gray-700"
      >
        {label}
      </label>
      <input
        id={id}
        className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
        {...props}
      />
    </div>
  );
}
