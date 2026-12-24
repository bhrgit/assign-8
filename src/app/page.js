import { ArrowRight } from "lucide-react";
import Link from "next/link";

import Banner from "@/components/banner";
import CommunitySection from "@/components/community-section";
import EventCard from "@/components/event-card";
import FeatureSection from "@/components/feature-section";

export default async function Home() {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/upcomingEvents`);
  const upcomingEvents = await response.json();

  return (
    <main>
      <Banner />
      <FeatureSection />
      <section className="bg-zinc-100 px-5 py-10 sm:py-12">
        <div className="mx-auto max-w-[1000px]">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase text-emerald-700 tracking-[0.16em]">
                Happening soon in Dhaka
              </p>
              <h2 className="text-[32px] leading-tight font-extrabold tracking-[-0.03em] text-slate-900">
                Recent Upcoming Events
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Showing the 6 earliest upcoming social service initiatives open for volunteers.
              </p>
            </div>
            <Link
              className="inline-flex h-9 shrink-0 items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 text-[12px] font-bold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 sm:self-auto"
              href="/events"
            >
              View All Upcoming Events
              <ArrowRight aria-hidden="true" size={14} />
            </Link>
          </div>
          {upcomingEvents.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((event) => (
                <EventCard event={event} key={event._id} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-600">
              There are no upcoming events right now. Please check back soon.
            </p>
          )}
        </div>
      </section>
      <CommunitySection />
    </main>
  );
}
