import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";
import adminService from "../../services/adminService";
import { useAuth } from "../../context/AuthContext";
import { formatDate, capitalize } from "../../utils/helpers";

const ManageEvents = () => {
  const { token } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchEvents = async () => {
    try {
      const data = await adminService.getAllEvents(token);
      setEvents(data.events || []);
    } catch {
      setMessage("Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [token]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this event?")) return;
    try {
      await adminService.deleteEvent(id, token);
      setMessage("Event deleted");
      fetchEvents();
    } catch (err) {
      setMessage(err.response?.data?.message || "Delete failed");
    }
  };

  return (
    <DashboardLayout title="Manage Events">
      <Link to="/admin/dashboard" className="retro-back">← Back to Dashboard</Link>

      {message && <div className="retro-success">{message}</div>}
      {loading && <p>Loading...</p>}

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {events.map((event) => (
          <div key={event._id} className="retro-list-item">
            <div>
              <h3 className="retro-display" style={{ fontSize: "1.1rem" }}>{event.title}</h3>
              <p style={{ fontSize: "0.875rem", color: "#4a4035", marginTop: "0.35rem" }}>
                {formatDate(event.date)} · {event.venue} · by {event.organizer?.name}
              </p>
              <div style={{ marginTop: "0.5rem" }}>
                <span className="retro-tag">{capitalize(event.category)}</span>
                <span className="retro-tag" style={{ background: event.isPublished ? "#ffd166" : "#fff" }}>
                  {event.isPublished ? "Published" : "Draft"}
                </span>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              <Link to={`/events/${event._id}`} className="retro-pill-btn retro-pill-btn--outline retro-pill-btn--sm">
                View
              </Link>
              <button type="button" onClick={() => handleDelete(event._id)} className="retro-pill-btn retro-pill-btn--sm">
                Delete
              </button>
            </div>
          </div>
        ))}
        {!loading && events.length === 0 && (
          <div className="retro-empty"><p>No events found.</p></div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default ManageEvents;
