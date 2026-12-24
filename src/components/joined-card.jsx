"use client";

import {
  CalendarDays,
  Check,
  CircleX,
  MapPin,
  UsersRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast";
import { getTokenFromClient } from "@/lib/getTokenFromClient";


const typeColors = {
  Donation: "bg-amber-100 text-amber-800",
  FoodDrive: "bg-orange-100 text-orange-800",
  "Food Drive": "bg-orange-100 text-orange-800",
  Cleanup: "bg-emerald-100 text-emerald-800",
  Plantation: "bg-teal-100 text-teal-800",
  "Tree Plantation": "bg-teal-100 text-teal-800",
  Healthcare: "bg-rose-100 text-rose-800",
  Education: "bg-indigo-100 text-indigo-800",
};

const typeLabels = {
  FoodDrive: "Food Drive",
  "Tree Plantation": "Plantation",
};

const JoinedCard = ({ joinedEvent }) => {
  const router = useRouter();
  const date = new Date(joinedEvent.eventDate);
  const formattedDate = Number.isNaN(date.getTime())
    ? "Date to be announced"
    : date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
  const joinedCount = Array.isArray(joinedEvent.volunteers)
    ? joinedEvent.volunteers.length
    : 0;
  const badgeColor =
    typeColors[joinedEvent.type] || "bg-slate-100 text-slate-700";

  const handleCancelAttendance = async () => {
    const jwtToken = await getTokenFromClient();
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/my-events/${joinedEvent.eventId}`,
      {
        method: "DELETE",
        headers: {
          authorization: `Bearer ${jwtToken}`,
        },
      },
    );
    const data = await res.json();
    console.log("Cancel Attendance Response:", data);

    if (res.ok) {
      toast.add({
        type: "success",
        description: "Attendance canceled successfully!",
      });
      router.refresh();
    }
  };

  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-slate-200 bg-white">
      <div className="relative aspect-[2/1] bg-slate-200">
        <Image
          alt={joinedEvent.title || "Community event"}
          className="object-cover"
          fill
          sizes="(max-width: 640px) 100vw, 310px"
          src={joinedEvent.image}
          unoptimized
        />
        <span
          className={`absolute top-2.5 left-2.5 rounded-full px-3 py-1 text-[10px] font-semibold ${badgeColor}`}
        >
          {typeLabels[joinedEvent.type] || joinedEvent.type}
        </span>
        <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-emerald-900/90 px-2.5 py-1 text-[10px] font-semibold text-white">
          <Check aria-hidden="true" size={12} />
          Joined
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px]">
          <span className="inline-flex items-center gap-1 font-medium text-emerald-800">
            <CalendarDays aria-hidden="true" size={12} />
            {formattedDate}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-500">
            <UsersRound
              aria-hidden="true"
              className="text-amber-600"
              size={12}
            />
            {joinedCount} Joined
          </span>
        </div>

        <h2 className="mt-2 line-clamp-2 min-h-10 text-[15px] leading-5 font-bold text-slate-900">
          {joinedEvent.title}
        </h2>

        <p className="mt-1 flex min-w-0 items-center gap-1 text-[10px] text-slate-600">
          <MapPin
            aria-hidden="true"
            className="shrink-0 text-orange-500"
            size={12}
          />
          <span className="truncate">{joinedEvent.location}</span>
        </p>

        <p className="mt-3 line-clamp-2 min-h-9 text-xs leading-[18px] text-slate-600">
          {joinedEvent.description}
        </p>

        <div className="mt-auto flex items-center gap-1.5 pt-4">
          <Link
            className="inline-flex h-8 flex-1 items-center justify-center rounded-lg bg-emerald-800 text-[11px] font-bold text-white shadow-sm transition hover:bg-emerald-900"
            href={`/events/${joinedEvent?.eventId}`}
          >
            View Event
          </Link>
          <button
            aria-label={`Cancel attendance for ${joinedEvent.title}`}
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-rose-200 text-rose-500 transition hover:bg-rose-50"
            onClick={handleCancelAttendance}
            type="button"
          >
            <CircleX aria-hidden="true" size={14} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default JoinedCard;
