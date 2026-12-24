"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { getTokenFromClient } from "@/lib/getTokenFromClient";


const DeleteEventDialog = ({ event }) => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    setIsDeleting(true);
    setError("");

    const jwtToken = await getTokenFromClient();
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/events/${event._id}`,
        {
          method: "DELETE",
          headers: {
            authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      const result = await response.json();

      if (!response.ok) {
        setError(`Delete failed (${response.status}). Please try again.`);
        return;
      }

      if (result.deletedCount !== 1) {
        setError("This event was not found and could not be deleted.");
        return;
      }

      setOpen(false);
      router.refresh();
    } catch (requestError) {
      console.error("Failed to delete event:", requestError);
      setError("Could not reach the server. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <AlertDialog
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (isOpen) {
          setError("");
        }
      }}
      open={open}
    >
      <AlertDialogTrigger
        render={
          <Button
            className="inline-flex items-center justify-center rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2 text-[10px] font-semibold text-rose-700 transition hover:border-rose-300 hover:bg-rose-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
            type="button"
          >
            Delete
          </Button>
        }
      />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this event?</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete {event.title || "this event"}. This
            action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        {error && (
          <p className="text-sm text-rose-700" role="alert">
            {error}
          </p>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            disabled={isDeleting}
            onClick={handleDelete}
            type="button"
          >
            {isDeleting ? "Deleting..." : "Delete event"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
export default DeleteEventDialog;
