import { useState, useEffect } from "react";
import RetroLayout from "../components/RetroLayout";
import RetroEventCard from "../components/RetroEventCard";
import eventService from "../services/eventService";

const categories = ["all", "technical", "cultural", "sports", "workshop", "seminar", "other"];

const EventsList = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await eventService.getAllEvents();
        setEvents(data.events || []);
      } catch {
        setError("Failed to load events. Make sure the backend is running.");
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const filtered = events.filter((e) => {
    const matchCategory = filter === "all" || e.category === filter;
    const matchSearch =
      !search ||
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.description.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <RetroLayout
      title="Browse Events"
      subtitle="Discover and register for upcoming campus events"
    >
      <div className="retro-toolbar">
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="retro-input"
        />
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="retro-select">
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === "all" ? "All Categories" : c.charAt(0).toUpperCase() + c.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {loading && <p style={{ textAlign: "center", padding: "2rem" }}>Loading events...</p>}
      {error && <div className="retro-error">{error}</div>}

      {!loading && !error && filtered.length === 0 && (
        <div className="retro-empty">
          <p>No events found.</p>
          <p style={{ fontSize: "0.875rem", marginTop: "0.5rem", color: "#4a4035" }}>Check back later for new events.</p>
        </div>
      )}

      <div className="retro-events-grid">
        {filtered.map((event) => (
          <RetroEventCard key={event._id} event={event} />
        ))}
      </div>
    </RetroLayout>
  );
};

export default EventsList;
