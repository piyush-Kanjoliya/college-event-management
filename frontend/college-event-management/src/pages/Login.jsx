import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import authService from "../services/authService";
import RetroNav from "../components/RetroNav";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await authService.login(formData);
      login(data.user, data.token);
      const routes = { student: "/student/dashboard", organizer: "/organizer/dashboard", admin: "/admin/dashboard" };
      navigate(routes[data.user.role] || "/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="retro-page">
      <RetroNav />
      <div className="retro-inner retro-auth-wrap">
        <div className="retro-card retro-auth-card">
          <h2 className="retro-display" style={{ textAlign: "center", fontSize: "1.75rem" }}>Welcome back</h2>
          <p style={{ textAlign: "center", marginTop: "0.5rem", marginBottom: "1.5rem", color: "#4a4035", fontSize: "0.9rem" }}>
            Sign in to CampusEventX
          </p>

          {error && <div className="retro-error">{error}</div>}

          <form onSubmit={handleSubmit} className="retro-form">
            <div>
              <label className="retro-label">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="retro-input"
                required
              />
            </div>
            <div>
              <label className="retro-label">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="retro-input"
                required
              />
            </div>
            <button type="submit" className="retro-pill-btn" style={{ width: "100%" }} disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.875rem", color: "#4a4035" }}>
            No account?{" "}
            <Link to="/register" style={{ fontWeight: 700, color: "#1a1208" }}>Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
