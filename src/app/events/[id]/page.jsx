import { notFound } from "next/navigation";
import EventDetailsCard from "@/components/event-details-card";

export default async function EventDetailsPage({ params }) {
  const { id } = await params;
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`, {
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
