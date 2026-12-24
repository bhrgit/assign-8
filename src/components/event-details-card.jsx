"use client";

import {
  ArrowLeft,
  CalendarDays,
  HandHeart,
  MapPin,
  UsersRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { toast } from "@/components/ui/toast";
import { useState } from "react";

export default function EventDetailsCard({ event }) {
  const eventDate = new Date(event.date);
  const formattedDate = Number.isNaN(eventDate.getTime())
    ? "Date to be announced"
    : eventDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

  const volunteers = Array.isArray(event.volunteers) ? event.volunteers : [];
  const organizerInitial = event.creatorName?.charAt(0) || "C";

  // console.log(event) 

  const { data: session } = authClient.useSession();
  const user = session?.user;
  const [isJoined, setIsJoined] = useState(false);
  
  const handleJoinEvent = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.add({
        type: "warning",
        description: "Please log in to join the event.",
      });
      window.location.href = "/sign-in";
      return ;
    }

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/join-event`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          eventId: event?._id || event?.id,
          eventDate: event?.date,          
          userEmail: user.email,
          userName: user.name,
          title: event.title,
          type: event.type,
          location: event.location,          
          image: event.image,
          description: event.description,          
          volunteers: ["Sajid Hasan", "Farhan Ali", "Rafiul Karim"],
        }),
      });

      if (!res.ok) {
        throw new Error(`Join event request failed with status ${res.status}`);
      }

      setIsJoined(true);
      toast.add({
        type: "success",
        description: "You have successfully joined the event!",
      });
    } catch (error) {
      console.error("Failed to join event:", error);
      toast.add({
        type: "error",
        description: "Failed to join the event. Please try again.",
      });
    }
    
  };
  

  return (
    <main className="min-h-[calc(100vh-66px)] bg-[#fafafa] px-4 py-8 sm:px-5 sm:py-10">
      <div className="mx-auto max-w-[710px]">
        <Link
          className="mb-4 inline-flex items-center gap-2 text-xs font-semibold text-slate-600 transition hover:text-emerald-800"
          href="/events"
        >
          <ArrowLeft aria-hidden="true" size={15} />
          Back to Upcoming Events
        </Link>

        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="relative aspect-[2.5/1] min-h-[190px] bg-slate-200 sm:min-h-[280px]">
            <Image
              alt={event.title || "Community event"}
              className="object-cover"
              fill
              priority
              sizes="(max-width: 720px) 100vw, 710px"
              src={event.image}
              unoptimized
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-amber-100 px-3 py-1 text-[10px] font-bold text-amber-800">
              {event.type} Initiative
            </span>
            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-slate-900/80 px-3 py-1.5 text-[10px] font-semibold text-white">
              <UsersRound
                aria-hidden="true"
                className="text-amber-400"
                size={12}
              />
              {volunteers.length} Volunteers Registered
            </span>
          </div>

          <div className="grid gap-7 p-5 sm:p-7 md:grid-cols-[minmax(0,1fr)_200px]">
            <div>
              <h1 className="text-[25px] leading-[1.12] font-extrabold tracking-tight text-slate-900 sm:text-[28px]">
                {event.title}
              </h1>

              <div className="mt-4 grid gap-3 border-y border-slate-200 py-3 sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                    <CalendarDays aria-hidden="true" size={14} />
                  </span>
                  <div>
                    <p className="text-[9px] font-bold tracking-wide text-slate-400">
                      EVENT DATE
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-slate-700">
                      {formattedDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                    <MapPin aria-hidden="true" size={14} />
                  </span>
                  <div>
                    <p className="text-[9px] font-bold tracking-wide text-slate-400">
                      LOCATION
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-slate-700">
                      {event.location}
                    </p>
                  </div>
                </div>
              </div>

              <section className="mt-5">
                <h2 className="text-sm font-bold text-slate-900">
                  About This Social Service Drive
                </h2>
                <p className="mt-2 text-[13px] leading-[1.55] text-slate-600">
                  {event.description}
                </p>
              </section>

              <section className="mt-6">
                <h2 className="text-[11px] font-bold tracking-wide text-slate-500">
                  CONFIRMED VOLUNTEERS ({volunteers.length})
                </h2>
                {volunteers.length > 0 ? (
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {volunteers.map((volunteer) => (
                      <li
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-medium text-slate-600"
                        key={volunteer}
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-emerald-600"
                        />
                        {volunteer}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-xs text-slate-500">
                    No volunteers have joined yet.
                  </p>
                )}
              </section>
            </div>

            <aside className="h-fit rounded-xl border border-slate-200 bg-slate-50 p-4">
              {isJoined ? (
                <div>
                  <p className="text-[9px] font-bold tracking-wide text-slate-400">
                    EVENT COORDINATOR
                  </p>
                  <div className="mt-3 flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-xs font-bold text-white">
                      {user?.name?.charAt(0) || "V"}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-slate-800">
                        {user?.name || "Farhana Islam"}
                      </p>
                      <p className="truncate text-[9px] text-slate-500">
                        {user?.email || "volunteer@bondhon.org"}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex h-10 items-center justify-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 text-xs font-bold text-emerald-800">
                    <span aria-hidden="true" className="text-emerald-600">✓</span>
                    Joined Event
                  </div>
                  <p className="mt-2 text-center text-[9px] leading-relaxed text-slate-500">
                    Saved in your Joined Events<br />schedule.
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="text-[9px] font-bold tracking-wide text-slate-400">
                    EVENT COORDINATOR
                  </h2>
                  <div className="mt-3 flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-800 text-xs font-bold text-white">
                      {organizerInitial}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-slate-800">
                        {event.creatorName || "Community Coordinator"}
                      </p>
                      <p className="truncate text-[9px] text-slate-500">
                        {event.creatorEmail}
                      </p>
                    </div>
                  </div>
                  <div className="my-3 border-t border-slate-200" />
                  <form onSubmit={handleJoinEvent}>
                    <button
                      className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-emerald-800 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-900"
                      type="submit"
                    >
                      <HandHeart aria-hidden="true" size={15} />
                      Join Event
                    </button>
                  </form>
                  <p className="mt-2 text-center text-[9px] leading-relaxed text-slate-500">
                    Login required to confirm volunteer RSVP
                  </p>
                </>
              )}
            </aside>
          </div>
        </article>
      </div>
    </main>
  );
}
