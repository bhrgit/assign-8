import ManageCard from "@/components/manage-card";

export default async function ManageEventPage() {
  const response = await fetch("http://localhost:8000/events", {
    cache: "no-store",
  });
  const events = await response.json();

  return (
    <div className="mx-auto max-w-[1200px] grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <ManageCard event={event} key={event._id} />
      ))}
    </div>
  );
}
