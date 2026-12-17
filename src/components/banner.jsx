import { ArrowRight, CirclePlus, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const featuredDriveImage =
  "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80";

export default function Banner() {
  return (
    <section className="relative isolate overflow-hidden bg-[#034b3b] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_55%_45%,rgba(16,123,91,0.28),transparent_58%)]"
      />

      <div className="mx-auto grid max-w-[1000px] items-center gap-8 px-5 py-10 my-20 sm:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] sm:gap-8 sm:px-0 sm:py-10">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-700/40 px-2.5 py-1 text-[9px] font-semibold text-emerald-100">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-amber-400"
            />
            Grassroots Social Impact Across Dhaka City
          </p>

          <h1 className="max-w-[470px] text-[clamp(2rem,4vw,2.25rem)] leading-[1.05] font-extrabold tracking-[-0.045em]">
            Uniting Dhaka’s Hands for{" "}
            <span className="text-amber-400">Real Community Change.</span>
          </h1>

          <p className="mt-4 max-w-[455px] text-[13px] leading-[1.5] font-medium text-emerald-100/85">
            Discover, organize, and volunteer in local social service
            events—from winter blanket drives in Mirpur and Mohammadpur to lake
            cleanups at Dhanmondi and midnight meals at Kamlapur.
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <Link
              className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-4 py-2.5 text-[11px] font-bold text-white shadow-lg shadow-amber-950/20 transition hover:bg-amber-500"
              href={"/events"}
            >
              Explore Upcoming Events
              <ArrowRight aria-hidden="true" size={14} />
            </Link>
            <Link
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-[11px] font-semibold text-white transition hover:bg-white/15"
              href={`/initiative`}
            >
              <CirclePlus
                aria-hidden="true"
                className="text-amber-400"
                size={13}
              />
              Start an Initiative
            </Link>
          </div>

          <div className="mt-4 grid max-w-[340px] grid-cols-3 border-t border-emerald-500/30 pt-4">
            <div>
              <p className="text-[22px] leading-none font-extrabold text-amber-400">
                42+
              </p>
              <p className="mt-1 text-[9px] font-semibold text-emerald-100/80">
                Dhaka Ward Drives
              </p>
            </div>
            <div>
              <p className="text-[22px] leading-none font-extrabold">1,850+</p>
              <p className="mt-1 text-[9px] font-semibold text-emerald-100/80">
                Active Volunteers
              </p>
            </div>
            <div>
              <p className="text-[22px] leading-none font-extrabold text-teal-300">
                14,200
              </p>
              <p className="mt-1 text-[9px] font-semibold text-emerald-100/80">
                Citizens Supported
              </p>
            </div>
          </div>
        </div>

        <article
          className="rounded-2xl border border-white/20 bg-white/10 p-2.5 shadow-xl shadow-emerald-950/20 backdrop-blur-sm"
          id="events"
        >
          <div className="flex items-center justify-between px-1.5 py-2 text-[9px] font-bold">
            <span className="text-amber-300">NEXT FEATURED DRIVE</span>
            <span className="rounded-full border border-emerald-300/30 bg-emerald-400/15 px-2 py-1 text-[8px] text-emerald-100">
              Open for Volunteers
            </span>
          </div>

          <div className="relative aspect-[2.05/1] overflow-hidden rounded-xl">
            <Image
              alt="Winter Clothes Distribution"
              className="object-cover"
              fill
              sizes="(max-width: 640px) 100vw, 320px"
              src={featuredDriveImage}
              unoptimized
            />
          </div>

          <div className="px-1.5 pt-3">
            <h2 className="text-[14px] leading-snug font-bold">
              Winter Clothes Distribution – Mirpur 10, Dhaka
            </h2>
            <p className="mt-1 flex items-center gap-1 text-[9px] font-medium text-emerald-100/80">
              <MapPin aria-hidden="true" className="text-amber-400" size={11} />
              Mirpur 10 Circle, Dhaka
            </p>
            <Link
              className="mt-3 flex w-full items-center justify-center rounded-lg bg-white px-3 py-2 text-[10px] font-bold text-emerald-950 transition hover:bg-emerald-50"
              href={`/events`}
              // href={`/events/${events.id}`}
              
            >
              View Details &amp; Join Squad
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
