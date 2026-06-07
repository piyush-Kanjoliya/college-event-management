import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";
import adminService from "../../services/adminService";
import { useAuth } from "../../context/AuthContext";

const AdminDashboard = () => {
  const { user, token } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await adminService.getStats(token);
        setStats(data.stats);
      } catch { /* keep null */ }
    };
    if (token) fetchStats();
  }, [token]);

  const statCards = [
    { label: "Total Users", value: stats?.totalUsers },
    { label: "Students", value: stats?.totalStudents },
    { label: "Organizers", value: stats?.totalOrganizers },
    { label: "Events", value: stats?.totalEvents },
    { label: "Upcoming", value: stats?.upcomingEvents },
    { label: "Registrations", value: stats?.totalRegistrations },
  ];

  const actions = [
    { to: "/admin/users", label: "Manage Users" },
    { to: "/admin/events", label: "Manage Events" },
    { to: "/events", label: "Public Events", outline: true },
    { to: "/admin/dashboard", label: "Refresh Stats", outline: true },
  ];

  return (
    <DashboardLayout title="Admin Dashboard">
      <div className="retro-stats-grid">
        {statCards.map((s) => (
          <div key={s.label} className="retro-stat">
            <p className="retro-stat__label">{s.label}</p>
            <p className="retro-stat__num">{s?.value ?? "—"}</p>
          </div>
        ))}
      </div>

      <div className="retro-grid-2">
        <div className="retro-card">
          <h3>My Profile</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.9rem", color: "#4a4035" }}>
            <p><strong>Name:</strong> {user?.name}</p>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Role:</strong> {user?.role}</p>
          </div>
        </div>

        <div className="retro-card">
          <h3>Quick Actions</h3>
          <div className="retro-actions-grid">
            {actions.map((a) => (
              <Link
                key={a.label}
                to={a.to}
                className={`retro-pill-btn retro-pill-btn--sm ${a.outline ? "retro-pill-btn--outline" : ""}`}
                style={{ width: "100%", textAlign: "center" }}
              >
                {a.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
