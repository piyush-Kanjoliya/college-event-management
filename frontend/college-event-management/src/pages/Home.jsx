import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import eventService from "../services/eventService";
import { formatDate, getEventImage, capitalize } from "../utils/helpers";

const TICKER_ITEMS = [
  "#CAMPUSEVENTX",
  "SUMMER '26",
  "HACKATHONS",
  "CULTURAL FESTS",
  "QR CHECK-IN",
  "CERTIFICATES",
];

const FEATURES = [
  "Event Discovery & Registration",
  "QR Code Digital Passes",
  "Team & Individual Sign-ups",
  "Organizer Dashboard",
  "Live Attendance Tracking",
  "PDF Certificates",
  "Admin Analytics",
  "Multi-Department Support",
  "Real-time Notifications",
];

const ROLES = [
  {
    name: "Students",
    desc: "Browse events, register instantly, and collect verified certificates.",
    img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Organizers",
    desc: "Create events, manage registrations, and track attendance live.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Admins",
    desc: "Oversee users, events, and platform-wide analytics in one place.",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
  },
];

const HERO_PORTRAITS = [
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1517245386807-bb43d82acfdf?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=200&q=80",
];

const Home = () => {
  const { user } = useAuth();
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await eventService.getAllEvents();
        setFeaturedEvents((data.events || []).slice(0, 3));
      } catch {
        setFeaturedEvents([]);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const registerLink = user ? "/student/dashboard" : "/register";
  const tickerContent = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="home-page">
      {/* Full-width top banner */}
      <div className="retro-hero-banner">
        <img
          src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=80"
          alt="Campus events crowd"
        />
        <div className="retro-hero-banner__overlay" />
      </div>

      {/* Top bar */}
      <div className="home-inner home-topbar">
        <span className="home-badge">Built for your campus</span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", alignItems: "center" }}>
          <Link to="/events" className="home-pill-btn home-pill-btn--outline" style={{ boxShadow: "2px 2px 0 #1a1208", fontSize: "0.8rem", padding: "0.5rem 1rem", minHeight: "38px" }}>
            Events
          </Link>
          {!user && (
            <Link to="/login" className="home-pill-btn home-pill-btn--outline" style={{ boxShadow: "2px 2px 0 #1a1208", fontSize: "0.8rem", padding: "0.5rem 1rem", minHeight: "38px" }}>
              Login
            </Link>
          )}
          <Link to={registerLink} className="home-pill-btn">
            {user ? "Go to Dashboard" : "Create your account"}
          </Link>
        </div>
      </div>

      {/* Hero sunburst */}
      <section className="home-hero">
        <div className="home-hero__burst">
          <h1 className="home-hero__title home-display">
            CAMPUS
            <br />
            EVENT X
          </h1>
          <p className="home-hero__meta">
            When: All year round &nbsp;·&nbsp; Where: Your college campus
          </p>
          {HERO_PORTRAITS.map((src, i) => (
            <img
              key={src}
              src={src}
              alt=""
              className={`home-hero__portrait home-hero__portrait--${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Intro */}
      <section className="home-inner home-intro">
        <div>
          <h2 className="home-display">
            The best bits of campus events, combined.
          </h2>
          <p>
            CampusEventX brings hackathons, cultural fests, workshops, and sports meets
            into one platform — so students discover what matters and organizers run events
            without the spreadsheet chaos.
          </p>
          <p>
            Register in seconds, get a QR pass on your phone, and walk in. Organizers approve
            teams, track attendance, and issue certificates automatically when the event wraps.
          </p>
          <Link to="/events" className="home-pill-btn home-pill-btn--orange" style={{ marginTop: "0.5rem" }}>
            Explore live events
          </Link>
        </div>
        <div className="home-photo-grid">
          <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=500&q=80" alt="Campus event" />
          <img src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80" alt="Hackathon" />
          <img src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=400&q=80" alt="Cultural fest" />
        </div>
      </section>

      {/* Platform features */}
      <section className="home-inner home-features">
        <h2 className="home-display">Included in the platform</h2>
        <div className="home-features__grid">
          {FEATURES.map((f) => (
            <div key={f} className="home-features__item">{f}</div>
          ))}
        </div>
        <p style={{ marginTop: "1.5rem", fontSize: "0.875rem", fontWeight: 600 }}>
          <Link to="/events" style={{ color: "#1a1208", textDecoration: "underline" }}>
            More features coming soon…
          </Link>
        </p>
      </section>

      {/* Ticker */}
      <div className="home-ticker-wrap">
        <div className="home-ticker">
          {tickerContent.map((item, i) => (
            <span key={`${item}-${i}`}>{item}</span>
          ))}
        </div>
      </div>

      {/* Roles */}
      <section className="home-inner home-roles">
        <h2 className="home-display">Built for every role</h2>
        <div className="home-roles__grid">
          {ROLES.map((role) => (
            <div key={role.name} className="home-role-card">
              <img src={role.img} alt={role.name} className="home-role-card__avatar" />
              <h3 className="home-display">{role.name}</h3>
              <p>{role.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming events */}
      <section className="home-inner home-events">
        <div className="home-events__header">
          <div>
            <h2 className="home-display" style={{ fontSize: "clamp(1.5rem, 3.5vw, 2rem)" }}>
              Active & upcoming competitions
            </h2>
            <p style={{ fontSize: "0.9rem", color: "#4a4035", marginTop: "0.35rem" }}>
              Secure your seat before registration closes.
            </p>
          </div>
          <Link to="/events" className="home-pill-btn home-pill-btn--outline">
            Browse all events →
          </Link>
        </div>

        {loading && <p style={{ textAlign: "center", padding: "2rem" }}>Loading events…</p>}

        {!loading && featuredEvents.length === 0 && (
          <div style={{ textAlign: "center", padding: "2.5rem", background: "#fff", border: "3px solid #1a1208", borderRadius: "1rem" }}>
            <p style={{ marginBottom: "1rem" }}>No published events yet — check back soon!</p>
            <Link to="/events" className="home-pill-btn home-pill-btn--orange">View events page</Link>
          </div>
        )}

        <div className="home-events__grid">
          {featuredEvents.map((event) => (
            <article key={event._id} className="home-event-card">
              <img src={getEventImage(event)} alt={event.title} />
              <div className="home-event-card__body">
                <span className="home-event-card__tag">{capitalize(event.category)} · {event.department || "Campus"}</span>
                <h3 className="home-display">{event.title}</h3>
                <p>{event.description}</p>
                <div className="home-event-card__footer">
                  <span style={{ fontSize: "0.8rem", fontWeight: 700 }}>{formatDate(event.date)}</span>
                  <Link to={`/events/${event._id}`} className="home-pill-btn" style={{ fontSize: "0.75rem", padding: "0.45rem 0.85rem", minHeight: "36px", boxShadow: "2px 2px 0 #1a1208" }}>
                    View details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA cards */}
      <section className="home-inner">
        <h2 className="home-display" style={{ textAlign: "center", fontSize: "clamp(1.5rem, 3.5vw, 2rem)", marginBottom: "1.5rem" }}>
          Ready to get started?
        </h2>
        <div className="home-cta-row">
          <div className="home-cta-card home-cta-card--stripes">
            <div>
              <h3 className="home-display">Join the next event</h3>
              <p>Create your account, pick an event, and get your QR pass instantly. It takes less than a minute.</p>
            </div>
            <Link to={registerLink} className="home-pill-btn" style={{ alignSelf: "flex-start" }}>
              {user ? "Open dashboard" : "Create your account"}
            </Link>
          </div>
          <div className="home-cta-card home-cta-card--plain">
            <div>
              <h3 className="home-display">Organizing an event?</h3>
              <p>Publish hackathons, fests, and workshops. Manage registrations and attendance from one dashboard.</p>
            </div>
            <Link to="/register" className="home-pill-btn home-pill-btn--orange" style={{ alignSelf: "flex-start" }}>
              Register as organizer
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <img
          className="home-footer__bg"
          src="https://images.unsplash.com/photo-1523580494863-6f3031224a88?auto=format&fit=crop&w=1600&q=80"
          alt=""
        />
        <div className="home-footer__content home-inner" style={{ maxWidth: "1180px" }}>
          <div>
            <h2 className="home-display">See you there!</h2>
            <p style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
              Questions? <a href="mailto:support@campuseventx.com">support@campuseventx.com</a>
            </p>
          </div>
          <Link to={registerLink} className="home-pill-btn">
            {user ? "Go to dashboard" : "Create your account"}
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default Home;
