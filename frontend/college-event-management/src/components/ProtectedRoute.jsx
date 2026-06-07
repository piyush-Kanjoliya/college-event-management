import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="retro-page" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ fontWeight: 700, color: "#4a4035" }}>Loading...</p>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" />;

  if (!allowedRoles.includes(user.role)) return <Navigate to="/" />;

  return children;
};

export default ProtectedRoute;
