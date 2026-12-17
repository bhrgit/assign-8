import Image from "next/image";

const galleryItems = [
  {
    title: "Winter Warmth Drive – Mirpur 10",
    description: "Distributing 600+ jackets and shawls to night-shift workers",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Children smiling together at a community event",
  },
  {
    title: "Dhanmondi Lake Clean-Up",
    description:
      "Youth volunteers collecting plastic waste along Rabindra Sarobar",
    image:
      "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Volunteers working together on a community project",
  },
  {
    title: "Kamlapur Midnight Meal Kitchen",
    description: "Serving hot khichuri meals to unhoused railway commuters",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Volunteers preparing food for people in need",
  },
  {
    title: "Hatirjheel Green Canopy",
    description:
      "Planting native Krishnachura and Neem saplings along walkways",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Hands planting a small green plant",
  },
];

export default function CommunitySection() {
  return (
    <section className="bg-[#fafafa] px-5 py-14 text-slate-900 sm:py-16">
      <div className="mx-auto max-w-[1000px]">
        <div className="mx-auto max-w-[470px] text-center">
          <p className="text-[9px] font-bold tracking-[0.16em] text-emerald-700">
            MOMENTS OF SOLIDARITY
          </p>
          <h2 className="mt-2 text-2xl leading-tight font-extrabold tracking-tight">
            Community Service Gallery
          </h2>
          <p className="mt-2 text-[11px] leading-normal text-slate-600">
            Snapshots from recent citizen-led relief drives, lake cleanups, and
            greening campaigns across Dhaka.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryItems.map((item) => (
            <article
              className="group relative aspect-[1.12/1] overflow-hidden rounded-xl bg-slate-800"
              key={item.title}
            >
              <Image
                alt={item.imageAlt}
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 190px"
                src={item.image}
                unoptimized
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-black/85 via-black/10 to-transparent"
              />
              <div className="absolute right-3 bottom-3 left-3 text-white">
                <h3 className="text-[11px] leading-snug font-bold">
                  {item.title}
                </h3>
                <p className="mt-1 text-[9px] leading-[1.4] text-white/85">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="relative mt-12 overflow-hidden rounded-2xl bg-emerald-950 p-6 text-white shadow-xl shadow-emerald-950/10 sm:grid sm:grid-cols-[1.2fr_1fr] sm:items-center sm:gap-8 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-br from-amber-400/15 via-transparent to-emerald-500/20"
          />

          <div className="relative">
            <p className="inline-flex rounded-full bg-amber-400/20 px-2 py-1 text-[8px] font-bold tracking-wide text-amber-300">
              WEEKLY DHAKA RELIEF DISPATCH
            </p>
            <h2 className="mt-2 text-xl leading-tight font-extrabold tracking-tight sm:text-2xl">
              Never Miss a Local Volunteer Call
            </h2>
            <p className="mt-1 max-w-[430px] text-[11px] leading-[1.5] text-emerald-100/85">
              Subscribe to get Friday morning alerts whenever new winter clothes
              drives, blood camps, or cleanup events open near your Dhaka
              neighborhood.
            </p>
          </div>

          <div className="relative mt-5 sm:mt-0">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <div className="flex gap-2">
              <input
                className="min-w-0 flex-1 rounded-lg bg-white px-3 py-2.5 text-[10px] text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-offset-2 focus:outline-amber-400"
                id="newsletter-email"
                placeholder="Enter your email address..."
                type="email"
              />
              <button
                className="rounded-lg bg-amber-600 px-4 py-2.5 text-[10px] font-bold text-white transition-colors hover:bg-amber-500"
                type="button"
              >
                Subscribe
              </button>
            </div>
            <p className="mt-2 text-[8px] text-emerald-100/65">
              Zero spam. Unsubscribe anytime with one click.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
