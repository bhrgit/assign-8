"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const eventTypes = [
  "Donation",
  "Food Drive",
  "Cleanup",
  "Tree Plantation",
  "Healthcare",
  "Education",
  "Non-cash Donation",
];

const EditEventDialog = ({ event }) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [eventType, setEventType] = useState(event.type || "");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const dateValue = event.date ? String(event.date).slice(0, 10) : "";
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minimumDate = tomorrow.toISOString().split("T")[0];

  async function handleSubmit(submitEvent) {
    submitEvent.preventDefault();
    setIsSaving(true);
    setError("");

    const formData = new FormData(submitEvent.currentTarget);
    const updatedEvent = {
      title: formData.get("title"),
      type: formData.get("type"),
      location: formData.get("location"),
      date: formData.get("date"),
      image: formData.get("image"),
      description: formData.get("description"),
    };

    try {
      const response = await fetch(
        `http://localhost:8000/events/${event._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            authorization: "user logged in",
          },
          body: JSON.stringify(updatedEvent),
        },
      );

      if (!response.ok) {
        setError(`Update failed (${response.status}). Please try again.`);
        return;
      }

      setOpen(false);
      router.refresh();
    } catch (requestError) {
      console.error("Failed to update event:", requestError);
      setError("Could not reach the server. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (isOpen) {
          setError("");
          setEventType(event.type || "");
        }
      }}
      open={open}
    >
      <DialogTrigger
        render={
          <Button
            className="rounded-lg bg-emerald-800 px-3.5 py-2 text-[10px] font-semibold text-white shadow-sm transition hover:bg-emerald-900"
            type="button"
          >
            Update
          </Button>
        }
      />
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Update event</DialogTitle>
          <DialogDescription>Edit the event details below.</DialogDescription>
        </DialogHeader>

        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-2">
            <Label htmlFor={`event-title-${event._id}`}>Event title</Label>
            <Input
              defaultValue={event.title || ""}
              id={`event-title-${event._id}`}
              name="title"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`event-type-${event._id}`}>Event type</Label>
            <select
              className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-[13px] text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
              id={`event-type-${event._id}`}
              name="type"
              onChange={(changeEvent) => setEventType(changeEvent.target.value)}
              required
              value={eventType}
            >
              {!eventTypes.includes(eventType) && eventType && (
                <option value={eventType}>{eventType}</option>
              )}
              {eventTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`event-location-${event._id}`}>Location</Label>
            <Input
              defaultValue={event.location || ""}
              id={`event-location-${event._id}`}
              name="location"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`event-date-${event._id}`}>Date</Label>
            <Input
              defaultValue={dateValue}
              min={minimumDate}
              id={`event-date-${event._id}`}
              name="date"
              required
              type="date"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`event-image-${event._id}`}>Image URL</Label>
            <Input
              defaultValue={event.image || ""}
              id={`event-image-${event._id}`}
              name="image"
              required
              type="url"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={`event-description-${event._id}`}>
              Description
            </Label>
            <textarea
              className="min-h-24 w-full rounded-lg border border-input bg-transparent px-2.5 py-2 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              defaultValue={event.description || ""}
              id={`event-description-${event._id}`}
              name="description"
              required
            />
          </div>

          {error && (
            <p className="text-sm text-rose-700" role="alert">
              {error}
            </p>
          )}

          <DialogFooter>
            <DialogClose
              render={
                <Button disabled={isSaving} type="button" variant="outline">
                  Cancel
                </Button>
              }
            />
            <Button disabled={isSaving} type="submit">
              {isSaving ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditEventDialog;
