import { CirclePlus } from "lucide-react";
import { headers } from "next/headers";
import Link from "next/link";
import ManageCard from "@/components/manage-card";
import { auth } from "@/lib/auth";
import { getTokenFromServer } from "@/lib/getTokenFromServer";

export default async function ManageEventPage() {
  const session = await auth.api.getSession({
      headers: await headers(),
    });
    const userEmail = session?.user?.email;
    const userName = session?.user?.name;

  const jwtToken = await getTokenFromServer();

  let createdEvents = [];

  if (userEmail) {
    try {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/manage-event/${userEmail}`, {
    cache: "no-store",
    headers: {
      authorization: `Bearer ${jwtToken}`,
    },
  });
  if (response.ok) {
        const responseData = await response.json();
        createdEvents = Array.isArray(responseData) ? responseData : [];
      }
    } catch (error) {
      console.error("Failed to load created events:", error);
    }
  
  }

  return (
    <main className="min-h-[calc(100vh-66px)] bg-[#fafafa] px-5 py-10">
      <div className="mx-auto max-w-[1000px]">
        <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-bold tracking-[0.14em] text-orange-700 uppercase">
              Coordinator Workspace
            </p>
            <h1 className="mt-2 text-[28px] leading-tight font-extrabold tracking-tight text-slate-900">
              Manage My Created Events
            </h1>
            <p className="mt-1 text-[13px] leading-5 text-slate-600">
              Showing initiatives created by{" "}
              <span className="font-semibold text-slate-800">
                {userEmail || "your account"}
              </span>
              . Update details or delete events anytime.
            </p>
          </div>
          <Link
            className="inline-flex h-9 shrink-0 items-center justify-center gap-2 self-start rounded-lg bg-emerald-800 px-4 text-[11px] font-bold text-white shadow-sm transition hover:bg-emerald-900 sm:self-auto"
            href="/create-event"
          >
            <CirclePlus aria-hidden="true" size={14} />
            Create New Event
          </Link>
        </header>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {createdEvents.map((event) => (
            <ManageCard event={event} key={event._id} />
          ))}
        </div>
      </div>
    </main>
  );
}
