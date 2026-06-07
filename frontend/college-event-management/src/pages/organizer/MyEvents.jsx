import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";
import eventService from "../../services/eventService";
import { useAuth } from "../../context/AuthContext";
import { formatDate, capitalize } from "../../utils/helpers";

const MyEvents = () => {
  const { token } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchEvents = async () => {
    try {
      const data = await eventService.getMyEvents(token);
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
      await eventService.deleteEvent(id, token);
      setMessage("Event deleted");
      fetchEvents();
    } catch (err) {
      setMessage(err.response?.data?.message || "Delete failed");
    }
  };

  const togglePublish = async (event) => {
    try {
      await eventService.updateEvent(event._id, { isPublished: !event.isPublished }, token);
      fetchEvents();
    } catch (err) {
      setMessage(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <DashboardLayout title="My Events">
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
        <Link to="/organizer/dashboard" className="retro-back" style={{ marginBottom: 0 }}>← Back to Dashboard</Link>
        <Link to="/organizer/create-event" className="retro-pill-btn retro-pill-btn--orange retro-pill-btn--sm">
          + Create Event
        </Link>
      </div>

      {message && <div className="retro-success">{message}</div>}
      {loading && <p>Loading...</p>}

      {!loading && events.length === 0 && (
        <div className="retro-empty">
          <p>No events yet.</p>
          <Link to="/organizer/create-event" className="retro-pill-btn retro-pill-btn--sm" style={{ marginTop: "1rem" }}>
            Create your first event
          </Link>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {events.map((event) => (
          <div key={event._id} className="retro-list-item">
            <div>
              <h3 className="retro-display" style={{ fontSize: "1.1rem" }}>{event.title}</h3>
              <p style={{ fontSize: "0.875rem", color: "#4a4035", marginTop: "0.35rem" }}>
                {formatDate(event.date)} · {event.venue} · {capitalize(event.category)}
              </p>
              <div style={{ marginTop: "0.5rem" }}>
                <span className="retro-tag" style={{ background: event.isPublished ? "#ffd166" : "#fff" }}>
                  {event.isPublished ? "Published" : "Draft"}
                </span>
                <span className="retro-tag">{event.status}</span>
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              <Link to={`/organizer/events/${event._id}/registrations`} className="retro-pill-btn retro-pill-btn--outline retro-pill-btn--sm">
                Registrations
              </Link>
              <button type="button" onClick={() => togglePublish(event)} className="retro-pill-btn retro-pill-btn--sm retro-pill-btn--orange">
                {event.isPublished ? "Unpublish" : "Publish"}
              </button>
              <button type="button" onClick={() => handleDelete(event._id)} className="retro-pill-btn retro-pill-btn--sm">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default MyEvents;
