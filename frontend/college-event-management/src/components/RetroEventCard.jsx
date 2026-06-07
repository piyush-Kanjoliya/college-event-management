import { Link } from "react-router-dom";
import { formatDate, getEventImage, capitalize } from "../utils/helpers";

const RetroEventCard = ({ event }) => (
  <article className="retro-event-card home-event-card">
    <img src={getEventImage(event)} alt={event.title} style={{ width: "100%", height: 160, objectFit: "cover" }} />
    <div className="home-event-card__body">
      <span className="home-event-card__tag">
        {capitalize(event.category)}{event.department ? ` · ${event.department}` : ""}
      </span>
      <h3 className="retro-display">{event.title}</h3>
      <p>{event.description}</p>
      <div className="home-event-card__footer">
        <span style={{ fontSize: "0.8rem", fontWeight: 700 }}>{formatDate(event.date)}</span>
        <Link to={`/events/${event._id}`} className="retro-pill-btn retro-pill-btn--sm">
          View details
        </Link>
      </div>
    </div>
  </article>
);

export default RetroEventCard;
