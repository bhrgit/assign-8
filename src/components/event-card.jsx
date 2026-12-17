import { ArrowRight, CalendarDays, MapPin, UsersRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const typeColors = {
  Donation: "bg-amber-100 text-amber-800",
  FoodDrive: "bg-orange-100 text-orange-800",
  Cleanup: "bg-emerald-100 text-emerald-800",
  Plantation: "bg-teal-100 text-teal-800",
  Healthcare: "bg-rose-100 text-rose-800",
  Education: "bg-indigo-100 text-indigo-800",
};

export default function EventCard({ event }) {
  const date = new Date(event.date);
  const formattedDate = Number.isNaN(date.getTime())
    ? "Date to be announced"
    : date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

  // The number of joined volunteers comes from the volunteers array.
  const joinedCount = Array.isArray(event.volunteers)
    ? event.volunteers.length
    : 0;
  const badgeColor = typeColors[event.type] || "bg-slate-100 text-slate-700";

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_20px_rgba(15,23,42,0.10)]">
      <div className="relative h-48 bg-slate-200">
        <Image
          alt={event.title || "Community event"}
          className="object-cover"
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 385px"
          src={event.image}
          unoptimized
        />
        <span
          className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-semibold ${badgeColor}`}
        >
          {event.type}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
            <CalendarDays aria-hidden="true" size={14} />
            {formattedDate}
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <UsersRound
              aria-hidden="true"
              className="text-amber-600"
              size={14}
            />
            {joinedCount} Joined
          </span>
        </div>

        <h2 className="mt-3 text-base leading-snug font-bold text-slate-900">
          {event.title}
        </h2>

        <p className="mt-2 flex items-start gap-1.5 text-xs text-slate-600">
          <MapPin
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-orange-500"
            size={14}
          />
          <span>{event.location}</span>
        </p>

        <p className="mt-3 line-clamp-2 min-h-10 text-sm leading-relaxed text-slate-600">
          {event.description}
        </p>

        <Link
          className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-emerald-800 text-sm font-bold text-white shadow-md shadow-emerald-900/15 transition hover:bg-emerald-900"
          href={`/events/${event._id}`}
        >
          View Event
          <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </article>
  );
}
