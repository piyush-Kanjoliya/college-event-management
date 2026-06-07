import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import authService from "../services/authService";
import RetroNav from "../components/RetroNav";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "", email: "", password: "", role: "student", college: "", department: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await authService.register(formData);
      login(data.user, data.token);
      const routes = { student: "/student/dashboard", organizer: "/organizer/dashboard", admin: "/admin/dashboard" };
      navigate(routes[data.user.role] || "/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="retro-page">
      <RetroNav />
      <div className="retro-inner retro-auth-wrap">
        <div className="retro-card retro-auth-card">
          <h2 className="retro-display" style={{ textAlign: "center", fontSize: "1.75rem" }}>Create account</h2>
          <p style={{ textAlign: "center", marginTop: "0.5rem", marginBottom: "1.5rem", color: "#4a4035", fontSize: "0.9rem" }}>
            Join CampusEventX today
          </p>

          {error && <div className="retro-error">{error}</div>}

          <form onSubmit={handleSubmit} className="retro-form">
            {[
              { name: "name", label: "Full Name", type: "text" },
              { name: "email", label: "Email", type: "email" },
              { name: "password", label: "Password", type: "password", minLength: 6 },
              { name: "college", label: "College", type: "text", optional: true },
              { name: "department", label: "Department", type: "text", optional: true },
            ].map((f) => (
              <div key={f.name}>
                <label className="retro-label">{f.label}</label>
                <input
                  type={f.type}
                  name={f.name}
                  value={formData[f.name]}
                  onChange={(e) => setFormData({ ...formData, [f.name]: e.target.value })}
                  className="retro-input"
                  required={!f.optional}
                  minLength={f.minLength}
                />
              </div>
            ))}
            <div>
              <label className="retro-label">Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="retro-select"
              >
                <option value="student">Student</option>
                <option value="organizer">Organizer</option>
              </select>
            </div>
            <button type="submit" className="retro-pill-btn retro-pill-btn--orange" style={{ width: "100%" }} disabled={loading}>
              {loading ? "Creating..." : "Create Account"}
            </button>
          </form>

          <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.875rem", color: "#4a4035" }}>
            Have an account?{" "}
            <Link to="/login" style={{ fontWeight: 700, color: "#1a1208" }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
