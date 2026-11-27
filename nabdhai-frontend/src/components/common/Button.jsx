import { Loader2 } from "lucide-react";

const variants = {
  primary: "bg-primary-600 hover:bg-primary-700",
  danger: "bg-red-600 hover:bg-red-700",
};

export default function Button({
  loading = false,
  disabled = false,
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  return (
    <button
      disabled={loading || disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="size-4 animate-spin" />}
      {children}
    </button>
  );
}
