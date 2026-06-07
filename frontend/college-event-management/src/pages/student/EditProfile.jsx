import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";
import userService from "../../services/userService";
import { useAuth } from "../../context/AuthContext";

const EditProfile = () => {
  const { user, token, login } = useAuth();

  const [form, setForm] = useState({ name: "", college: "", department: "" });
  const [passwords, setPasswords] = useState({ oldPassword: "", newPassword: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        college: user.college || "",
        department: user.department || "",
      });
    }
  }, [user]);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const data = await userService.updateProfile(form, token);
      login({ ...data.user, id: data.user._id || data.user.id }, token);
      setMessage("Profile updated successfully");
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    try {
      await userService.changePassword(passwords, token);
      setMessage("Password changed successfully");
      setPasswords({ oldPassword: "", newPassword: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Password change failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="Edit Profile">
      <Link to="/student/dashboard" className="retro-back">← Back to Dashboard</Link>

      {message && <div className="retro-success">{message}</div>}
      {error && <div className="retro-error">{error}</div>}

      <div className="retro-grid-2">
        <div className="retro-card">
          <form onSubmit={handleProfileSubmit} className="retro-form">
            <h3>Profile Information</h3>
            <div>
              <label className="retro-label">Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="retro-input"
                required
              />
            </div>
            <div>
              <label className="retro-label">College</label>
              <input
                type="text"
                value={form.college}
                onChange={(e) => setForm({ ...form, college: e.target.value })}
                className="retro-input"
              />
            </div>
            <div>
              <label className="retro-label">Department</label>
              <input
                type="text"
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="retro-input"
              />
            </div>
            <p style={{ fontSize: "0.875rem", color: "#4a4035" }}>Email: {user?.email}</p>
            <button type="submit" disabled={loading} className="retro-pill-btn" style={{ width: "100%" }}>
              Save Profile
            </button>
          </form>
        </div>

        <div className="retro-card">
          <form onSubmit={handlePasswordSubmit} className="retro-form">
            <h3>Change Password</h3>
            <div>
              <label className="retro-label">Current Password</label>
              <input
                type="password"
                value={passwords.oldPassword}
                onChange={(e) => setPasswords({ ...passwords, oldPassword: e.target.value })}
                className="retro-input"
                required
              />
            </div>
            <div>
              <label className="retro-label">New Password</label>
              <input
                type="password"
                value={passwords.newPassword}
                onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                className="retro-input"
                minLength={6}
                required
              />
            </div>
            <button type="submit" disabled={loading} className="retro-pill-btn retro-pill-btn--outline" style={{ width: "100%" }}>
              Change Password
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default EditProfile;
