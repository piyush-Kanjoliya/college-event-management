import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Button from "./ui/Button";

const Navbar = ({ variant = "light" }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isDark = variant === "dark";

  const dashboardPath =
    user?.role === "admin"
      ? "/admin/dashboard"
      : user?.role === "organizer"
        ? "/organizer/dashboard"
        : "/student/dashboard";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      className={`w-full px-4 sm:px-6 lg:px-10 xl:px-14 py-3 flex flex-wrap justify-between items-center gap-3 ${
        isDark ? "bg-transparent border-b border-white/10" : "bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm"
      }`}
    >
      <Link
        to="/"
        className={`text-lg sm:text-xl font-extrabold tracking-tight shrink-0 ${
          isDark
            ? "text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-indigo-300"
            : "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600"
        }`}
      >
        CampusEventX
      </Link>

      <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
        <Button
          to="/events"
          variant="ghost"
          size="sm"
          className={`!min-h-[38px] !border-0 ${isDark ? "!text-slate-200 hover:!bg-white/10 hover:!text-white" : ""}`}
        >
          Events
        </Button>

        {user ? (
          <>
            <Button
              to={dashboardPath}
              variant="ghost"
              size="sm"
              className={`!min-h-[38px] !border-0 hidden sm:inline-flex ${isDark ? "!text-slate-200 hover:!bg-white/10" : ""}`}
            >
              Dashboard
            </Button>
            <span className={`text-sm hidden md:inline truncate max-w-[120px] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              {user.name}
            </span>
            <Button
              onClick={handleLogout}
              variant="primary"
              size="sm"
              className="!min-h-[38px]"
            >
              Logout
            </Button>
          </>
        ) : (
          <>
            <Button
              to="/login"
              variant="ghost"
              size="sm"
              className={`!min-h-[38px] !border-0 ${isDark ? "!text-slate-200 hover:!bg-white/10" : ""}`}
            >
              Login
            </Button>
            <Button to="/register" variant="primary" size="sm" className="!min-h-[38px]">
              Register
            </Button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
