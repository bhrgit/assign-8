import {
  HeartHandshake,
  ShieldCheck,
  SlidersHorizontal,
  UserPlus,
} from "lucide-react";

const features = [
  {
    title: "Verified Local Drives",
    description:
      "Every initiative is linked to an authenticated coordinator account with clear Dhaka location pins and future scheduling.",
    icon: ShieldCheck,
    iconStyle: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "One-Click Volunteer RSVP",
    description:
      "Join any upcoming cleanup, plantation, or blanket distribution drive and track your personal volunteer schedule chronologically.",
    icon: UserPlus,
    iconStyle: "bg-amber-100 text-amber-700",
  },
  {
    title: "Full Organizer Control",
    description:
      "Create new events in seconds, update logistics anytime, and manage your created initiatives from a private dashboard.",
    icon: SlidersHorizontal,
    iconStyle: "bg-teal-100 text-teal-700",
  },
  {
    title: "Hyper-Local Impact",
    description:
      "Focused directly on Dhaka’s communities—connecting students, professionals, and elders to serve side by side.",
    icon: HeartHandshake,
    iconStyle: "bg-orange-100 text-orange-700",
  },
];

export default function FeatureSection() {
  return (
    <section className="bg-[#fafafa] px-5 py-14 text-slate-900 sm:py-16">
      <div className="mx-auto max-w-[1000px]">
        <div className="mx-auto max-w-[470px] text-center">
          <p className="text-[9px] font-bold tracking-[0.16em] text-emerald-700">
            WHY BONDHON DHAKA
          </p>
          <h2 className="mt-2 text-2xl leading-[1.15] font-extrabold tracking-tight">
            Built for Transparent Neighborhood Action
          </h2>
          <p className="mt-2 text-[11px] leading-normal text-slate-600">
            Everything community organizers and local volunteers need to
            coordinate relief drives, cleanups, and welfare events seamlessly.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const FeatureIcon = feature.icon;

            return (
              <article
                className="rounded-xl border border-slate-200 bg-white p-4"
                key={feature.title}
              >
                <div
                  className={`mb-3 flex h-8 w-8 items-center justify-center rounded-lg ${feature.iconStyle}`}
                >
                  <FeatureIcon aria-hidden="true" size={16} />
                </div>
                <h3 className="text-[12px] leading-snug font-bold">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[10px] leading-normal text-slate-600">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
