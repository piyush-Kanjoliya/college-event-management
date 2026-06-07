import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";
import registrationService from "../../services/registrationService";
import { useAuth } from "../../context/AuthContext";
import { formatDate, capitalize } from "../../utils/helpers";

const MyRegistrations = () => {
  const { token } = useAuth();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchRegistrations = async () => {
    try {
      const data = await registrationService.getMyRegistrations(token);
      setRegistrations(data.registrations || []);
    } catch {
      setMessage("Failed to load registrations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, [token]);

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this registration?")) return;
    try {
      await registrationService.cancelRegistration(id, token);
      setMessage("Registration cancelled");
      fetchRegistrations();
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to cancel");
    }
  };

  return (
    <DashboardLayout title="My Registrations">
      <Link to="/student/dashboard" className="retro-back">← Back to Dashboard</Link>

      {message && <div className="retro-success">{message}</div>}
      {loading && <p>Loading...</p>}

      {!loading && registrations.length === 0 && (
        <div className="retro-empty">
          <p>No registrations yet.</p>
          <Link to="/events" className="retro-pill-btn retro-pill-btn--sm" style={{ marginTop: "1rem" }}>
            Browse Events
          </Link>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {registrations.map((reg) => (
          <div key={reg._id} className="retro-list-item">
            <div>
              <h3 className="retro-display" style={{ fontSize: "1.1rem" }}>{reg.event?.title || "Event"}</h3>
              <p style={{ fontSize: "0.875rem", color: "#4a4035", marginTop: "0.35rem" }}>
                {formatDate(reg.event?.date)} · {reg.event?.venue}
              </p>
              <div style={{ marginTop: "0.5rem" }}>
                <span className="retro-tag">{capitalize(reg.status)}</span>
                <span className="retro-tag" style={{ background: "#fff" }}>{reg.registrationType}</span>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              <Link to={`/events/${reg.event?._id}`} className="retro-pill-btn retro-pill-btn--outline retro-pill-btn--sm">
                View Event
              </Link>
              {reg.status === "pending" && (
                <button type="button" onClick={() => handleCancel(reg._id)} className="retro-pill-btn retro-pill-btn--sm">
                  Cancel
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default MyRegistrations;
