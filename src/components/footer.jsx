import { HeartHandshake, Mail, MapPin, Phone, X } from "lucide-react";
import Link from "next/link";

const platformRoutes = [
  { label: "Home Overview", href: "/" },
  { label: "Upcoming Events", href: "/events" },
  { label: "Create an Event", href: "/create-event" },
  { label: "My Joined Events", href: "/my-events" },
  { label: "Manage My Events", href: "/manage-event" },
];

const dhakaHubs = [
  { label: "Mirpur 10 & Pallabi", color: "bg-amber-400" },
  { label: "Dhanmondi Lake & Kalabagan", color: "bg-teal-400" },
  { label: "Kamlapur & Motijheel", color: "bg-amber-400" },
  { label: "Mohammadpur & Lalmatia", color: "bg-teal-400" },
  { label: "Uttara & Hatirjheel", color: "bg-amber-400" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-slate-300">
      <div className="mx-auto max-w-[1000px] px-5 pt-9 pb-7 sm:px-0">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.25fr_1.35fr_1.4fr]">
          <div>
            <Link
              aria-label="Bondhon Dhaka home"
              className="inline-flex items-center gap-2"
              href="/"
            >
              <span className="flex h-[27px] w-[27px] items-center justify-center rounded-lg bg-emerald-700 text-white">
                <HeartHandshake aria-hidden="true" size={17} />
              </span>
              <span className="text-[16px] leading-none font-extrabold tracking-tight text-white">
                Bondhon<span className="text-emerald-500">Dhaka</span>
              </span>
            </Link>

            <p className="mt-3 max-w-[190px] text-[10px] leading-[1.5] text-slate-400">
              Empowering neighborhoods across Dhaka—from Mirpur and Dhanmondi to
              Kamlapur and Uttara—to organize transparent, grassroots social
              service events together.
            </p>

            <div aria-hidden="true" className="mt-4 flex gap-2">
              <span className="flex h-6.75 w-6.75 items-center justify-center rounded-lg bg-slate-800 text-white">
                <X aria-hidden="true" size={12} />
              </span>
              <span className="flex h-6.75 w-6.75 items-center justify-center rounded-lg bg-slate-800 text-white">
                <span className="text-[13px] leading-none font-bold">f</span>
              </span>
              <span className="flex h-6.75 w-6.75 items-center justify-center rounded-lg bg-slate-800 text-white">
                <span className="relative h-3 w-3 rounded-lg border border-white">
                  <span className="absolute top-0.5 left-0.5 h-1.5 w-1.5 rounded-full border border-white" />
                  <span className="absolute top-px right-px h-0.5 w-0.5 rounded-full bg-white" />
                </span>
              </span>
              <span className="flex h-6.75 w-6.75 items-center justify-center rounded-lg bg-slate-800 text-white">
                <span className="text-[10px] leading-none font-bold">in</span>
              </span>
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-[11px] font-bold text-white">
              Platform Routes
            </h2>
            <ul className="space-y-2 text-[10px]">
              {platformRoutes.map((route) => (
                <li key={route.label}>
                  <Link
                    className="transition-colors hover:text-white"
                    href={route.href}
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-[11px] font-bold text-white">
              Active Dhaka Hubs
            </h2>
            <ul className="space-y-2 text-[10px]">
              {dhakaHubs.map((hub) => (
                <li className="flex items-center gap-2" key={hub.label}>
                  <span
                    aria-hidden="true"
                    className={`h-1 w-1 shrink-0 rounded-full ${hub.color}`}
                  />
                  <span>{hub.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-[11px] font-bold text-white">
              Coordination Desk
            </h2>
            <address className="space-y-2 text-[10px] leading-[1.45] not-italic">
              <p className="flex gap-2">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-emerald-500"
                  size={12}
                />
                <span>
                  House 1162, Road 10, Avenue 12,
                  <br />
                  Mirpur DOHS, Dhaka, Bangladesh
                </span>
              </p>
              <p className="flex gap-2">
                <Phone
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-emerald-500"
                  size={12}
                />
                <a className="hover:text-white" href="tel:+8801109626652">
                  +880 1109-626652 (24/7 Relief Line)
                </a>
              </p>
              <p className="flex gap-2">
                <Mail
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-emerald-500"
                  size={12}
                />
                <a
                  className="hover:text-white"
                  href="mailto:hello@bondhondhaka.org"
                >
                  hello@bondhondhaka.org
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-slate-700/70 pt-4 text-[9px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Bondhon Dhaka Community Initiative. Built for Next.js Social
            Impact.
          </p>
          <div className="flex gap-5">
            <Link
              className="transition-colors hover:text-slate-300"
              href="/transparency"
            >
              Transparency Policy
            </Link>
            <Link
              className="transition-colors hover:text-slate-300"
              href="/volunteer-safety"
            >
              Volunteer Safety
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
