import EventCard from "@/components/event-card";

export default async function AllEventsPage() {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`);
  const events = await response.json();

  return (
    <main className="min-h-[calc(100vh-66px)] bg-[#fafafa] px-5 py-8 sm:py-10">
      <div className="mx-auto max-w-[1200px]">
        <h1 className="mb-6 text-2xl font-extrabold text-slate-900">
          Upcoming Community Events
        </h1>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* Each API event object is passed to the reusable card component. */}
          {events.map((event) => (
            <EventCard event={event} key={event._id} />
          ))}
        </div>
      </div>
    </main>
  );
}
