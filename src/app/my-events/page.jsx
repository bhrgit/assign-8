import { headers } from "next/headers";
import JoinedCard from "@/components/joined-card";
import { auth } from "@/lib/auth";
import { getTokenFromServer } from "@/lib/getTokenFromServer";

export default async function MyJoinedPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const userEmail = session?.user?.email;

  const token= await getTokenFromServer();

  let joinedEvents = [];

  if (userEmail) {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/my-events/${userEmail}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const responseData = await response.json();
        joinedEvents = Array.isArray(responseData) ? responseData : [];
      }
    } catch (error) {
      console.error("Failed to load joined events:", error);
    }
  }

  const sortedJoinedEvents = [...joinedEvents].sort((first, second) => {
    const firstDate = new Date(first.eventDate).getTime();
    const secondDate = new Date(second.eventDate).getTime();

    if (Number.isNaN(firstDate)) return Number.isNaN(secondDate) ? 0 : 1;
    if (Number.isNaN(secondDate)) return -1;
    return firstDate - secondDate;
  });

  return (
    <main className="min-h-[calc(100vh-66px)] bg-[#fafafa] px-5 py-10 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-300">
        <header className="mb-8">
          <p className="text-[10px] font-bold tracking-[0.16em] text-emerald-700 uppercase">
            Volunteer Schedule
          </p>
          <h1 className="mt-1 text-[30px] leading-tight font-extrabold tracking-tight text-slate-900">
            My Joined Events
          </h1>
          <p className="mt-1 text-[13px] leading-5 text-slate-500">
            Sorted chronologically by upcoming event date so you never miss a
            community drive.
          </p>
        </header>

        {sortedJoinedEvents.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-3">
            {sortedJoinedEvents.map((joinedEvent) => (
              <JoinedCard joinedEvent={joinedEvent} key={joinedEvent._id} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-slate-200 bg-white px-5 py-8 text-center text-sm text-slate-500">
            You haven&apos;t joined any events yet.
          </p>
        )}
      </div>
    </main>
  );
}
