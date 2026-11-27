import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { HeartPulse, LogOut, Menu, X } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { DASHBOARD_BY_ROLE } from "../../utils/constants";

const baseLinks = [
  { to: "/", label: "الرئيسية" },
  { to: "/symptom-checker", label: "فحص الأعراض" },
  { to: "/doctors", label: "الأطباء" },
];

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
    isActive
      ? "bg-primary-50 text-primary-700"
      : "text-gray-600 hover:bg-gray-100"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const links = [
    ...baseLinks,
    // ...(isAuthenticated && user.role !== "Doctor"
    //   ? [{ to: "/doctors", label: "الأطباء" }]
    //   : []),
    ...(isAuthenticated
      ? [{ to: DASHBOARD_BY_ROLE[user.role], label: "لوحتي" }]
      : []),
  ];

  const closeMenu = () => setOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-primary-700"
        >
          <HeartPulse className="size-7" />
          نبض
        </Link>

        {/* روابط الشاشات الكبيرة */}
        <nav className="hidden items-center gap-1 md:flex">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === "/"} className={linkClass}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <div className="hidden items-center gap-1 md:flex">
              <p
                to="/profile"
                className="rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
              >
                {user.fullName}
              </p>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100"
              >
                <LogOut className="size-4 rtl:-scale-x-100" />
                خروج
              </button>
            </div>
          ) : (
            <Link
              to="/auth"
              className="hidden rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-700 md:inline-block"
            >
              تسجيل الدخول
            </Link>
          )}

          {/* زر القائمة للموبايل */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* قائمة الموبايل */}
      {open && (
        <div className="border-t border-gray-200 bg-white px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                onClick={closeMenu}
                className={linkClass}
              >
                {label}
              </NavLink>
            ))}

            {isAuthenticated ? (
              <>
                <NavLink
                  to="/profile"
                  onClick={closeMenu}
                  className={linkClass}
                >
                  {user.fullName}
                </NavLink>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-2 flex items-center justify-center gap-1.5 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                >
                  <LogOut className="size-4 rtl:-scale-x-100" />
                  خروج
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                onClick={closeMenu}
                className="mt-2 rounded-lg bg-primary-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-primary-700"
              >
                تسجيل الدخول
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
