import { notFound } from "next/navigation";
import EventDetailsCard from "@/components/event-details-card";

export default async function EventDetailsPage({ params }) {
  const { id } = await params;
  const response = await fetch("http://localhost:8000/events", {
    cache: "no-store",
  });
  const events = await response.json();

  // Find this event by the ID from the URL.
  const event = events.find((item) => item._id === id);

  if (!event) {
    notFound();
  }

  return <EventDetailsCard event={event} />;
}
