"use client";

import { Send } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";
import { getTokenFromClient } from "@/lib/getTokenFromClient";

const imagePresets = [
  {
    label: "Winter Clothes",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Food Drive",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Lake Cleanup",
    image:
      "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=900&q=80",
  },
  {
    label: "Tree Plantation",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=80",
  },
];

export default function CreateEventPage() {
  const [eventType, setEventType] = useState("Donation");
  const [imageUrl, setImageUrl] = useState(imagePresets[0].image);
  const { data: currentSession } = authClient.useSession();

  // This gives the date input a minimum value of tomorrow.
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minimumDate = tomorrow.toISOString().split("T")[0];

  async function handleSubmit (event) {
    event.preventDefault();

    const { data: session, error: sessionError } =
      await authClient.getSession();
    if (sessionError) {
      console.error("Failed to retrieve session:", sessionError);
      toast.add({
        type: "error",
        description: "Unable to verify your session. Please try again.",
      });
      return;
    }
    if (!session) {
      toast.add({
        type: "error",
        description: "Please sign in before creating an event.",
      });
      return;
    }

    const creatorEmail = session?.user?.email;
    const creatorName = session?.user?.name;

// "http://localhost:8000/events/create-event"

    const jwtToken = await getTokenFromClient();

    const res= await fetch(`${process.env.NEXT_PUBLIC_API_URL}/create-event`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${jwtToken}`,
      },
            
      body: JSON.stringify({
        title: event.target.title.value,
        type: event.target.type.value,
        location: event.target.location.value,
        date: event.target.date.value,
        image: event.target.image.value,
        description: event.target.description.value,
        creatorEmail: creatorEmail,
        creatorName: creatorName,
        volunteers: ["Sajid Hasan", "Farhan Ali", "Rafiul Karim"],
      }),
    });

    if (res.ok) {
      toast.add({
        type: "success",
        description: "Event has been created.",
      });
      event.target.reset();
      setEventType("Donation");
      setImageUrl(imagePresets[0].image);
    } else {
      toast.add({
        type: "error",
        description: "Failed to create event. Please try again.",
      });
    }

    const data = await res.json();

    console.log("Response from server:", data);

     // This is a visual form for now.
    // Later, connect this function to MongoDB and Better Auth.
  }

  return (
    <main className="min-h-[calc(100vh-66px)] bg-[#e5e7eb] px-4 py-8 sm:py-10">
      <div className="mx-auto w-full max-w-[660px] rounded-2xl border border-slate-200 bg-white px-6 py-7 shadow-[0_12px_30px_rgba(15,23,42,0.12)] sm:px-10 sm:py-8">
        <header>
          <p className="text-[11px] font-bold tracking-[0.08em] text-emerald-700">
            ORGANIZER PORTAL
          </p>
          <h1 className="mt-2 text-[28px] leading-tight font-extrabold tracking-tight text-slate-900">
            Create a Social Service Event
          </h1>
          <p className="mt-2 max-w-[520px] text-[14px] leading-[1.55] text-slate-600">
            Publish a new community initiative in Dhaka. Your coordinator email
            <span className="ml-1 font-semibold text-slate-800">
              {currentSession?.user?.email ?? "XXXX.dhaka@bondhon.org"}
            </span>
            <span> will be attached automatically.</span>
          </p>
        </header>

        <form className="mt-8" onSubmit={handleSubmit}>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                className="mb-2 block text-[13px] font-bold text-slate-700"
                htmlFor="event-title"
              >
                Event Title *
              </label>
              <input
                className="h-11 w-full rounded-xl border border-slate-300 px-3.5 text-[13px] text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                id="event-title"
                name="title"
                placeholder="e.g., Winter Clothes Distribution - Mirpur"
                required
                type="text"
              />
            </div>

            <div>
              <label
                className="mb-2 block text-[13px] font-bold text-slate-700"
                htmlFor="event-type"
              >
                Event Type *
              </label>
              <select
                className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-[13px] text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                id="event-type"
                name="type"
                onChange={(event) => setEventType(event.target.value)}
                value={eventType}
              >
                
                <option>Food Drive</option>
                <option>Cleanup</option>
                <option>Tree Plantation</option>
                <option>Healthcare</option>
                <option>Education</option>
                <option>Non-cash Donation</option>
              </select>
            </div>

            <div>
              <label
                className="mb-2 block text-[13px] font-bold text-slate-700"
                htmlFor="event-location"
              >
                Location (Dhaka Area) *
              </label>
              <input
                className="h-11 w-full rounded-xl border border-slate-300 px-3.5 text-[13px] text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                id="event-location"
                name="location"
                placeholder="e.g., Dhanmondi Lake, Dhaka"
                required
                type="text"
              />
            </div>

            <div>
              <label
                className="mb-2 block text-[13px] font-bold text-slate-700"
                htmlFor="event-date"
              >
                Event Date (Future Date Only) *
              </label>
              <input
                className="h-11 w-full rounded-xl border border-slate-300 px-3.5 text-[13px] text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                id="event-date"
                min={minimumDate}
                name="date"
                required
                type="date"
              />
              <p className="mt-1.5 text-[11px] text-slate-400">
                Must be a future date ({minimumDate} or later).
              </p>
            </div>
          </div>

          <div className="mt-5">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <label
                className="text-[13px] font-bold text-slate-700"
                htmlFor="event-image"
              >
                Thumbnail Image URL *
              </label>
              <span className="text-[11px] text-slate-400">Quick presets:</span>
              {imagePresets.map((preset) => (
                <button
                  className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 transition hover:bg-emerald-100"
                  key={preset.label}
                  onClick={() => setImageUrl(preset.image)}
                  type="button"
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <input
              className="h-11 w-full rounded-xl border border-slate-300 px-3.5 text-[13px] text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              id="event-image"
              name="image"
              onChange={(event) => setImageUrl(event.target.value)}
              required
              type="url"
              value={imageUrl}
            />
          </div>

          <div className="mt-5">
            <label
              className="mb-2 block text-[13px] font-bold text-slate-700"
              htmlFor="event-description"
            >
              Event Description &amp; Volunteer Instructions *
            </label>
            <textarea
              className="h-24 w-full resize-y rounded-xl border border-slate-300 px-3.5 py-3 text-[13px] text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              id="event-description"
              name="description"
              placeholder="Describe the community goal, meeting point, items needed, and volunteer roles..."
              required
            />
          </div>

          <div className="mt-7 flex justify-end gap-3 border-t border-slate-100 pt-4">
            <Link
              className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-200 px-5 text-[13px] font-bold text-emerald-700 transition hover:bg-slate-50"
              href="/"
            >
              Cancel
            </Link>
            <button
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 text-[13px] font-bold text-white shadow-md shadow-emerald-800/15 transition hover:bg-emerald-800"
              type="submit"
            >
              <Send aria-hidden="true" size={16} />
              Publish Event
            </button>
          </div>
        </form>
        
      </div>
    </main>
  );
}
