import Button from "./ui/Button";
import { formatDate, getEventImage, capitalize } from "../utils/helpers";

const EventCard = ({ event }) => {
  const image = getEventImage(event);

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden hover:shadow-xl hover:border-blue-200/60 hover:-translate-y-0.5 transition-all duration-300 flex flex-col h-full">
      <div className="relative h-48 bg-slate-100 overflow-hidden shrink-0">
        <img
          src={image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-lg shadow-sm">
          <span className="text-[10px] font-bold text-indigo-950 uppercase tracking-wide">
            {capitalize(event.category)}
          </span>
        </div>
        {event.status && (
          <div className="absolute top-3 right-3 bg-slate-900/75 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-[10px] font-semibold uppercase">
            {event.status}
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1 min-h-0">
        {event.department && (
          <span className="text-[11px] text-blue-600 font-bold uppercase tracking-wide">
            {event.department}
          </span>
        )}
        <h3 className="text-lg font-bold text-slate-900 mt-1 mb-2 line-clamp-2 leading-snug">{event.title}</h3>
        <p className="text-sm text-slate-500 line-clamp-2 flex-1 leading-relaxed">{event.description}</p>

        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Date</span>
            <span className="text-xs font-semibold text-slate-700 truncate block">{formatDate(event.date)}</span>
          </div>
          <Button
            to={`/events/${event._id}`}
            variant="outline"
            size="sm"
            className="w-full sm:w-auto shrink-0"
          >
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
