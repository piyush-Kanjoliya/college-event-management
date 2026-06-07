import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";
import registrationService from "../../services/registrationService";
import { useAuth } from "../../context/AuthContext";

const StudentDashboard = () => {
  const { user, token } = useAuth();
  const [stats, setStats] = useState({ registrations: 0, upcoming: 0, certificates: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await registrationService.getMyRegistrations(token);
        const regs = data.registrations || [];
        setStats({
          registrations: regs.length,
          upcoming: regs.filter((r) => r.event?.status === "upcoming" && r.status === "approved").length,
          certificates: regs.filter((r) => r.certificateIssued).length,
        });
      } catch { /* keep defaults */ }
    };
    if (token) fetchStats();
  }, [token]);

  const actions = [
    { to: "/events", label: "Browse Events" },
    { to: "/student/registrations", label: "My Registrations" },
    { to: "/student/profile", label: "Edit Profile" },
    { to: "/student/registrations", label: "Certificates", outline: true },
  ];

  return (
    <DashboardLayout title="Student Dashboard">
      <div className="retro-stats-grid">
        {[
          { label: "Registrations", value: stats.registrations },
          { label: "Upcoming", value: stats.upcoming },
          { label: "Certificates", value: stats.certificates },
        ].map((s) => (
          <div key={s.label} className="retro-stat">
            <p className="retro-stat__label">{s.label}</p>
            <p className="retro-stat__num">{s.value}</p>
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
            {user?.college && <p><strong>College:</strong> {user.college}</p>}
            {user?.department && <p><strong>Dept:</strong> {user.department}</p>}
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

export default StudentDashboard;
