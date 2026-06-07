import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const RetroNav = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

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
    <div className="retro-inner retro-topbar">
      <Link to="/" className="retro-badge retro-display" style={{ fontSize: "0.85rem" }}>
        CampusEventX
      </Link>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", alignItems: "center" }}>
        <Link to="/events" className="retro-pill-btn retro-pill-btn--outline retro-pill-btn--sm">
          Events
        </Link>
        {user ? (
          <>
            <Link to={dashboardPath} className="retro-pill-btn retro-pill-btn--outline retro-pill-btn--sm">
              Dashboard
            </Link>
            <button type="button" onClick={handleLogout} className="retro-pill-btn retro-pill-btn--sm">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="retro-pill-btn retro-pill-btn--outline retro-pill-btn--sm">
              Login
            </Link>
            <Link to="/register" className="retro-pill-btn retro-pill-btn--sm">
              Register
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default RetroNav;
