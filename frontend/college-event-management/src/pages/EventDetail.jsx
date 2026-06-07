import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import RetroLayout from "../components/RetroLayout";
import RetroNav from "../components/RetroNav";
import eventService from "../services/eventService";
import registrationService from "../services/registrationService";
import { useAuth } from "../context/AuthContext";
import { formatDate, getEventImage, capitalize } from "../utils/helpers";

const EventDetail = () => {
  const { id } = useParams();
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [registering, setRegistering] = useState(false);
  const [registerMsg, setRegisterMsg] = useState("");
  const [showTeamForm, setShowTeamForm] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [teamMembers, setTeamMembers] = useState([{ name: "", email: "" }]);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const data = await eventService.getEventById(id);
        setEvent(data.event);
      } catch {
        setError("Event not found");
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  const handleRegister = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (user.role !== "student") {
      setRegisterMsg("Only students can register for events");
      return;
    }

    if (event.eventType === "team" && !showTeamForm) {
      setShowTeamForm(true);
      return;
    }

    setRegistering(true);
    setRegisterMsg("");
    try {
      await registrationService.registerForEvent(
        {
          eventId: id,
          registrationType: event.eventType,
          teamName: event.eventType === "team" ? teamName : "",
          teamMembers: event.eventType === "team" ? teamMembers.filter((m) => m.name) : [],
        },
        token
      );
      setRegisterMsg("Registered successfully!");
      setShowTeamForm(false);
    } catch (err) {
      setRegisterMsg(err.response?.data?.message || "Registration failed");
    } finally {
      setRegistering(false);
    }
  };

  if (loading) {
    return (
      <div className="retro-page">
        <RetroNav />
        <p style={{ textAlign: "center", padding: "4rem" }}>Loading event...</p>
      </div>
    );
  }

  if (error || !event) {
    return (
      <RetroLayout title="Event not found" backTo="/events" backLabel="← Back to Events">
        <div className="retro-empty">
          <p>{error || "Event not found"}</p>
        </div>
      </RetroLayout>
    );
  }

  const image = getEventImage(event);
  const deadlinePassed = new Date() > new Date(event.registrationDeadline);

  return (
    <RetroLayout backTo="/events" backLabel="← Back to Events">
      <div className="retro-card" style={{ padding: 0, overflow: "hidden", maxWidth: 900, margin: "0 auto" }}>
        <div className="retro-detail-hero">
          <img src={image} alt={event.title} />
          <div style={{ position: "absolute", bottom: "1rem", left: "1rem", display: "flex", gap: "0.5rem" }}>
            <span className="retro-tag">{capitalize(event.category)}</span>
            <span className="retro-tag" style={{ background: "#ff9f43" }}>{event.eventType}</span>
          </div>
        </div>

        <div style={{ padding: "1.5rem 1.75rem" }}>
          <h1 className="retro-display" style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", marginBottom: "0.5rem" }}>
            {event.title}
          </h1>
          {event.department && (
            <p style={{ fontSize: "0.8rem", fontWeight: 800, textTransform: "uppercase", color: "#ff9f43", marginBottom: "1rem" }}>
              {event.department}
            </p>
          )}
          <p style={{ lineHeight: 1.6, marginBottom: "1.5rem", color: "#4a4035" }}>{event.description}</p>

          <div className="retro-detail-grid">
            {[
              ["Date", formatDate(event.date)],
              ["Venue", event.venue],
              ["Time", `${event.startTime} – ${event.endTime}`],
              ["Registration Deadline", formatDate(event.registrationDeadline)],
              ["Max Participants", event.maxParticipants],
              ["Team Size", event.teamSize],
              ...(event.prizeMoney ? [["Prize", event.prizeMoney]] : []),
              ...(event.organizer?.name ? [["Organizer", event.organizer.name]] : []),
            ].map(([label, value]) => (
              <div key={label} className="retro-detail-cell">
                <span>{label}</span>
                <p>{value}</p>
              </div>
            ))}
          </div>

          {showTeamForm && (
            <div className="retro-card" style={{ marginTop: "1.5rem", background: "#fff9f0" }}>
              <h3 className="retro-display">Team Registration</h3>
              <div className="retro-form" style={{ marginTop: "1rem" }}>
                <input
                  type="text"
                  placeholder="Team Name"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  className="retro-input"
                  required
                />
                {teamMembers.map((member, i) => (
                  <div key={i} className="retro-form-row">
                    <input
                      type="text"
                      placeholder="Member name"
                      value={member.name}
                      onChange={(e) => {
                        const updated = [...teamMembers];
                        updated[i].name = e.target.value;
                        setTeamMembers(updated);
                      }}
                      className="retro-input"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={member.email}
                      onChange={(e) => {
                        const updated = [...teamMembers];
                        updated[i].email = e.target.value;
                        setTeamMembers(updated);
                      }}
                      className="retro-input"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setTeamMembers([...teamMembers, { name: "", email: "" }])}
                  className="retro-back"
                  style={{ marginBottom: 0 }}
                >
                  + Add Member
                </button>
              </div>
            </div>
          )}

          {registerMsg && (
            <div className={registerMsg.includes("success") ? "retro-success" : "retro-error"} style={{ marginTop: "1rem" }}>
              {registerMsg}
            </div>
          )}

          <div style={{ marginTop: "1.5rem" }}>
            {!deadlinePassed ? (
              <button
                type="button"
                onClick={handleRegister}
                disabled={registering}
                className="retro-pill-btn retro-pill-btn--orange"
              >
                {registering ? "Registering..." : user ? "Register Now" : "Login to Register"}
              </button>
            ) : (
              <p style={{ color: "#b71c1c", fontWeight: 700 }}>Registration deadline has passed</p>
            )}
          </div>
        </div>
      </div>
    </RetroLayout>
  );
};

export default EventDetail;
