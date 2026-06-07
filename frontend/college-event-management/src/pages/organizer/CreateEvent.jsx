import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";
import eventService from "../../services/eventService";
import { useAuth } from "../../context/AuthContext";

const CreateEvent = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "technical",
    eventType: "individual",
    department: "",
    venue: "",
    date: "",
    startTime: "",
    endTime: "",
    registrationDeadline: "",
    maxParticipants: 100,
    teamSize: 1,
    prizeMoney: "",
    isPublished: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await eventService.createEvent(form, token);
      navigate("/organizer/events");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create event");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout title="Create Event">
      <Link to="/organizer/dashboard" className="retro-back">← Back to Dashboard</Link>

      {error && <div className="retro-error">{error}</div>}

      <form onSubmit={handleSubmit} className="retro-card retro-form" style={{ maxWidth: 720 }}>
        <div>
          <label className="retro-label">Title</label>
          <input name="title" value={form.title} onChange={handleChange} className="retro-input" required />
        </div>
        <div>
          <label className="retro-label">Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} rows={4} className="retro-textarea" required />
        </div>
        <div className="retro-form-row">
          <div>
            <label className="retro-label">Category</label>
            <select name="category" value={form.category} onChange={handleChange} className="retro-select">
              {["technical", "cultural", "sports", "workshop", "seminar", "other"].map((c) => (
                <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="retro-label">Event Type</label>
            <select name="eventType" value={form.eventType} onChange={handleChange} className="retro-select">
              <option value="individual">Individual</option>
              <option value="team">Team</option>
            </select>
          </div>
        </div>
        <div className="retro-form-row">
          <div>
            <label className="retro-label">Department</label>
            <input name="department" value={form.department} onChange={handleChange} className="retro-input" />
          </div>
          <div>
            <label className="retro-label">Venue</label>
            <input name="venue" value={form.venue} onChange={handleChange} className="retro-input" required />
          </div>
        </div>
        <div className="retro-form-row">
          <div>
            <label className="retro-label">Date</label>
            <input type="date" name="date" value={form.date} onChange={handleChange} className="retro-input" required />
          </div>
          <div>
            <label className="retro-label">Start Time</label>
            <input type="time" name="startTime" value={form.startTime} onChange={handleChange} className="retro-input" required />
          </div>
          <div>
            <label className="retro-label">End Time</label>
            <input type="time" name="endTime" value={form.endTime} onChange={handleChange} className="retro-input" required />
          </div>
        </div>
        <div className="retro-form-row">
          <div>
            <label className="retro-label">Registration Deadline</label>
            <input type="datetime-local" name="registrationDeadline" value={form.registrationDeadline} onChange={handleChange} className="retro-input" required />
          </div>
          <div>
            <label className="retro-label">Max Participants</label>
            <input type="number" name="maxParticipants" value={form.maxParticipants} onChange={handleChange} className="retro-input" min={1} />
          </div>
        </div>
        <div className="retro-form-row">
          <div>
            <label className="retro-label">Team Size</label>
            <input type="number" name="teamSize" value={form.teamSize} onChange={handleChange} className="retro-input" min={1} />
          </div>
          <div>
            <label className="retro-label">Prize Money</label>
            <input name="prizeMoney" value={form.prizeMoney} onChange={handleChange} className="retro-input" placeholder="e.g. ₹10,000" />
          </div>
        </div>
        <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 700, fontSize: "0.875rem" }}>
          <input type="checkbox" name="isPublished" checked={form.isPublished} onChange={handleChange} />
          Publish event immediately
        </label>
        <button type="submit" disabled={loading} className="retro-pill-btn retro-pill-btn--orange" style={{ width: "100%" }}>
          {loading ? "Creating..." : "Create Event"}
        </button>
      </form>
    </DashboardLayout>
  );
};

export default CreateEvent;
