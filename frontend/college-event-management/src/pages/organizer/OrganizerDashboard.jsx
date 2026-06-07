import { useState, useEffect } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import eventService from "../../services/eventService";
import registrationService from "../../services/registrationService";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";

const OrganizerDashboard = () => {
  const { user, token } = useAuth();
  const [stats, setStats] = useState({ events: 0, registrations: 0, upcoming: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await eventService.getMyEvents(token);
        const events = data.events || [];
        let totalRegs = 0;
        for (const event of events) {
          try {
            const regData = await registrationService.getEventRegistrations(event._id, token);
            totalRegs += regData.registrations?.length || 0;
          } catch { /* skip */ }
        }
        setStats({
          events: events.length,
          registrations: totalRegs,
          upcoming: events.filter((e) => e.status === "upcoming").length,
        });
      } catch { /* keep defaults */ }
    };
    if (token) fetchStats();
  }, [token]);

  const actions = [
    { to: "/organizer/create-event", label: "Create Event" },
    { to: "/organizer/events", label: "My Events" },
    { to: "/organizer/events", label: "Registrations", outline: true },
    { to: "/events", label: "Browse Events", outline: true },
  ];

  return (
    <DashboardLayout title="Organizer Dashboard">
      <div className="retro-stats-grid">
        {[
          { label: "My Events", value: stats.events },
          { label: "Registrations", value: stats.registrations },
          { label: "Upcoming", value: stats.upcoming },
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
          </div>
        </div>

        <div className="retro-card">
          <h3>Quick Actions</h3>
          <div className="retro-actions-grid">
            {actions.map((a) => (
              <Link
                key={a.label}
                to={a.to}
                className={`retro-pill-btn retro-pill-btn--sm retro-pill-btn--orange ${a.outline ? "retro-pill-btn--outline" : ""}`}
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

export default OrganizerDashboard;
