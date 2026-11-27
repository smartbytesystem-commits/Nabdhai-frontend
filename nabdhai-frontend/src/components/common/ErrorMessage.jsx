export default function ErrorMessage({ children, className = "" }) {
  if (!children) return null;

  return (
    <p
      role="alert"
      className={`rounded-lg bg-red-50 p-3 text-sm text-red-700 ${className}`}
    >
      {children}
    </p>
  );
}
