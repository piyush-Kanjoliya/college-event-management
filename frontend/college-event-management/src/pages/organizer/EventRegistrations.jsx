import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";
import registrationService from "../../services/registrationService";
import eventService from "../../services/eventService";
import { useAuth } from "../../context/AuthContext";
import { capitalize } from "../../utils/helpers";

const EventRegistrations = () => {
  const { eventId } = useParams();
  const { token } = useAuth();
  const [registrations, setRegistrations] = useState([]);
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchData = async () => {
    try {
      const [regData, eventData] = await Promise.all([
        registrationService.getEventRegistrations(eventId, token),
        eventService.getEventById(eventId),
      ]);
      setRegistrations(regData.registrations || []);
      setEvent(eventData.event);
    } catch {
      setMessage("Failed to load registrations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [eventId, token]);

  const updateStatus = async (id, status) => {
    try {
      await registrationService.updateRegistrationStatus(id, status, token);
      setMessage(`Registration ${status}`);
      fetchData();
    } catch (err) {
      setMessage(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <DashboardLayout title={`Registrations${event ? ` — ${event.title}` : ""}`}>
      <Link to="/organizer/events" className="retro-back">← Back to My Events</Link>

      <p style={{ fontSize: "0.875rem", color: "#4a4035", marginBottom: "1rem" }}>
        {registrations.length} total registrations
      </p>

      {message && <div className="retro-success">{message}</div>}
      {loading && <p>Loading...</p>}

      {!loading && registrations.length === 0 && (
        <div className="retro-empty">
          <p>No registrations yet.</p>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {registrations.map((reg) => (
          <div key={reg._id} className="retro-list-item">
            <div>
              <p className="retro-display" style={{ fontSize: "1rem" }}>{reg.student?.name}</p>
              <p style={{ fontSize: "0.875rem", color: "#4a4035" }}>
                {reg.student?.email} · {reg.student?.department}
              </p>
              {reg.teamName && (
                <p style={{ fontSize: "0.875rem", fontWeight: 700, color: "#ff9f43", marginTop: "0.35rem" }}>
                  Team: {reg.teamName}
                </p>
              )}
              <span className="retro-tag" style={{ marginTop: "0.5rem" }}>{capitalize(reg.status)}</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {reg.status === "pending" && (
                <>
                  <button type="button" onClick={() => updateStatus(reg._id, "approved")} className="retro-pill-btn retro-pill-btn--orange retro-pill-btn--sm">
                    Approve
                  </button>
                  <button type="button" onClick={() => updateStatus(reg._id, "rejected")} className="retro-pill-btn retro-pill-btn--sm">
                    Reject
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default EventRegistrations;
