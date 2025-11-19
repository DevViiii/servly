// src/app/page.tsx

import WaitlistForm from "./WaitlistForm";

const categories = [
  {
    name: "Automotive Services",
    description: "Oil changes, tire swaps, mobile mechanics, detailing.",
  },
  {
    name: "Home Cleaning",
    description: "Deep cleans, move-outs, regular upkeep.",
  },
  {
    name: "Handyman & Repairs",
    description: "Small fixes, mounting, and home projects.",
  },
  {
    name: "Plumbing & Electrical",
    description: "Leaks, fixture swaps, wiring, and lighting.",
  },
  {
    name: "HVAC & Heating/Cooling",
    description: "AC repair, furnace service, seasonal tune-ups.",
  },
  {
    name: "Landscaping & Lawn Care",
    description: "Yard maintenance, mowing, and seasonal cleanups.",
  },
  {
    name: "Moving & Delivery",
    description: "Local moves, furniture delivery, and junk removal.",
  },
  {
    name: "Beauty & Wellness",
    description: "Hair, nails, makeup, and massage at home.",
  },
  {
    name: "More Services",
    description: "Other local services, pet care, tutoring, and errands.",
  },
];

const stepsForCustomers = [
  {
    title: "1. Pick a service",
    text: "Choose what you need — cleaning, repairs, moving, beauty, auto and more.",
  },
  {
    title: "2. Compare providers",
    text: "Browse local businesses, see what they offer, and pick the one that fits you best.",
  },
  {
    title: "3. Book & relax",
    text: "Choose a time, confirm your request, and let them handle the rest.",
  },
];

const stepsForProviders = [
  {
    title: "1. Join Servly",
    text: "Create a profile and list the services you already offer.",
  },
  {
    title: "2. Get booked",
    text: "Customers find you, send requests, and you choose which ones to accept.",
  },
  {
    title: "3. Grow like a big brand",
    text: "Get a modern booking system and cleaner operations without hiring a tech team.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Soft top gradient */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-indigo-100/70 via-white to-white" />

      {/* NAVBAR */}
      <header className="relative z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-sky-400 text-sm font-bold text-white shadow-sm">
              S
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[18px] font-semibold tracking-tight">
                Servly
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-slate-500">
                Services, simplified
              </span>
            </div>
          </div>

          {/* Nav links */}
          <nav className="hidden gap-6 text-sm text-slate-600 md:flex">
            <a href="#how-it-works" className="hover:text-slate-900">
              How it works
            </a>
            <a href="#categories" className="hover:text-slate-900">
              Services
            </a>
            <a href="#business" className="hover:text-slate-900">
              For businesses
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button className="rounded-full border border-transparent px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-slate-200 hover:bg-slate-50">
              Log in
            </button>
            <button className="hidden rounded-full bg-[#4F46E5] px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-[#4338CA] md:inline-block">
              Join as a provider
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative z-10">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
          <div className="grid gap-6 md:grid-cols-2 md:items-start lg:gap-8">
            {/* Left side – text */}
            <div className="flex flex-col justify-center gap-6">
              <p className="inline-flex max-w-fit items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-[11px] font-medium tracking-[0.18em] text-indigo-700 uppercase">
                Beta • Launching in 2026
              </p>

              <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Find and book trusted local services.
              </h1>

              <p className="max-w-lg text-sm text-slate-600 sm:text-base">
                Servly makes it effortless for people to discover and book
                verified local service providers and gives small businesses the
                tools to operate with the polish of a large company. One place
                for booking, scheduling, and staying organized.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button className="rounded-full bg-[#4F46E5] px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#4338CA]">
                  Find a service
                </button>
                <button className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-800 hover:border-slate-300 hover:bg-slate-50">
                  I&apos;m a business
                </button>
                <span className="text-xs text-slate-500">
                  Web first • Mobile app coming after launch
                </span>
              </div>

              {/* Individuals & Businesses */}
              <div className="mt-4 flex flex-wrap gap-10 text-slate-600">
                {/* Individuals */}
                <div className="max-w-sm">
                  <p className="text-sm sm:text-base font-semibold text-slate-800">
                    For individuals
                  </p>
                  <p className="mt-1 text-sm sm:text-base text-slate-600">
                    Discover and book verified providers for cleaning, repairs,
                    moving, beauty, automotive services, and more — without the
                    frustration of messaging, phoning, waiting, or coordinating.
                  </p>
                </div>

                {/* Businesses */}
                <div className="max-w-sm">
                  <p className="text-sm sm:text-base font-semibold text-slate-800">
                    For businesses
                  </p>
                  <p className="mt-1 text-sm sm:text-base text-slate-600">
                    Run your business like a modern brand — with bookings,
                    schedules, and customers all in one place.
                  </p>
                </div>
              </div>
            </div>

            {/* Right side – Quick booking UI card */}
            <div className="flex items-start justify-center md:justify-end">
              {/* Outer gradient frame */}
              <div className="relative w-full max-w-md rounded-3xl bg-gradient-to-br from-indigo-300/70 via-indigo-200/40 to-purple-300/60 p-[2px] shadow-[0_0_45px_-10px_rgba(99,102,241,0.35)]">
                {/* Inner white card */}
                <div className="relative z-10 rounded-[22px] bg-white p-7 md:p-8">
                  {/* Title */}
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-base font-semibold text-slate-900">
                        Quick booking
                      </p>
                      <p className="text-sm text-slate-500">
                        Try how Servly will feel for customers.
                      </p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
                      Customer view
                    </span>
                  </div>

                  {/* Form */}
                  <div className="space-y-5">
                    {/* Service select */}
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">
                        What do you need?
                      </label>
                      <select className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100">
                        <option>Automotive Services</option>
                        <option>Home Cleaning</option>
                        <option>Handyman & Repairs</option>
                        <option>Plumbing & Electrical</option>
                        <option>HVAC & Heating/Cooling</option>
                        <option>Landscaping & Lawn Care</option>
                        <option>Moving & Delivery</option>
                        <option>Beauty & Wellness</option>
                        <option>More Services</option>
                      </select>
                    </div>

                    {/* Date + Time */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">
                          Date
                        </label>
                        <input
                          type="date"
                          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-sm font-medium text-slate-700">
                          Time
                        </label>
                        <input
                          type="time"
                          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"
                        />
                      </div>
                    </div>

                    {/* Location */}
                    <div className="space-y-1">
                      <label className="text-sm font-medium text-slate-700">
                        Location
                      </label>
                      <input
                        type="text"
                        placeholder="Enter your address"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 transition focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"
                      />
                    </div>

                    {/* Button */}
                    <button className="mt-2 w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:scale-[1.02] hover:bg-indigo-700">
                      See available providers
                    </button>

                    {/* Footnote */}
                    <p className="pt-1 text-sm leading-relaxed text-slate-500">
                      No messy DMs or lost notes — just clear bookings that both
                      you and the business can track.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="relative z-10 border-t border-slate-100 bg-white"
      >
        {/* subtle background glow */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-indigo-50/60 via-white to-white"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-18">
          <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">
            How Servly works
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
            One simple flow for people booking services, and a clean dashboard
            for the businesses that deliver them.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {/* Customers card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-[1px] hover:shadow-md">
              <p className="text-base sm:text-lg font-semibold text-slate-900">
                For individuals
              </p>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Servly helps you quickly find trusted local pros for any job —
                without the stress of messaging around, comparing quotes, or
                waiting for replies.
              </p>

              <div className="mt-4 space-y-4 text-sm text-slate-800">
                {stepsForCustomers.map((step) => (
                  <div key={step.title} className="flex gap-3">
                    <div className="mt-1 h-6 w-6 shrink-0 rounded-full bg-indigo-50 text-center text-[11px] font-semibold leading-6 text-indigo-600">
                      {step.title.split(".")[0]}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">
                        {step.title}
                      </p>
                      <p className="text-sm sm:text-base text-slate-600">
                        {step.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* scrolls to waitlist */}
              <a
                href="#waitlist"
                className="mt-6 block w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white text-center shadow-sm transition hover:scale-[1.02] hover:bg-indigo-700"
              >
                Get early access
              </a>
            </div>

            {/* Providers card */}
            <div
              id="business"
              className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-white p-6 shadow-sm transition hover:-translate-y-[1px] hover:shadow-md"
            >
              <p className="text-base sm:text-lg font-semibold text-slate-900">
                For service businesses
              </p>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Servly helps small service businesses get discovered, get
                booked, and run smoother — without juggling DMs, scattered
                calendars, or expensive software.
              </p>

              <div className="mt-4 space-y-4 text-sm text-slate-800">
                {stepsForProviders.map((step) => (
                  <div key={step.title} className="flex gap-3">
                    <div className="mt-1 h-6 w-6 shrink-0 rounded-full bg-slate-900/90 text-center text-[11px] font-semibold leading-6 text-white">
                      {step.title.split(".")[0]}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">
                        {step.title}
                      </p>
                      <p className="text-sm sm:text-base text-slate-600">
                        {step.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* also scrolls to waitlist */}
              <a
                href="#waitlist"
                className="mt-6 block w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white text-center transition hover:scale-[1.02] hover:bg-black"
              >
                Join the provider waitlist
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section
        id="categories"
        className="relative z-10 border-t border-slate-100 bg-white"
      >
        {/* soft background glow */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-indigo-50/50 via-white to-white"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-18">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">
                Services you can run through Servly
              </h2>
              <p className="mt-2 max-w-xl text-sm sm:text-base text-slate-600">
                Any local service that lives in texts, DMs, or a messy calendar
                right now can run through Servly instead.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm transition hover:-translate-y-[2px] hover:border-indigo-200 hover:shadow-md"
              >
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-600">
                    {cat.description}
                  </p>
                </div>

                <button className="mt-4 w-max text-sm sm:text-base font-medium text-indigo-600 underline-offset-2 transition hover:text-indigo-700 hover:underline">
                  Explore {cat.name.toLowerCase()} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WAITLIST SECTION */}
      <section
        id="waitlist"
        className="relative z-10 border-t border-slate-100 bg-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <div className="max-w-2xl">
            <h2 className="text-xl font-semibold text-slate-900 sm:text-2xl">
              Be part of Servly&apos;s launch.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Join the waitlist to be the first to try Servly when we go live.
              Whether you&apos;re looking for services or running a business,
              we&apos;ll keep you in the loop as we launch in new areas.
            </p>
          </div>

          {/* Client-side waitlist form */}
          <WaitlistForm />
        </div>
      </section>

      {/* FOOTER / CTA */}
      <footer className="relative z-10 border-t border-slate-100 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            {/* Left text block */}
            <div className="max-w-lg">
              <p className="text-base sm:text-lg font-semibold text-slate-900">
                Be part of Servly&apos;s launch.
              </p>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                Get notified when Servly goes live and be the first to try it.
              </p>
            </div>

            {/* Buttons block */}
            <div className="flex flex-wrap gap-3">
              <a
                href="#waitlist"
                className="rounded-full bg-indigo-600 px-5 py-2 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-indigo-700"
              >
                Join the waitlist
              </a>
              <a
                href="#business"
                className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm sm:text-base font-medium text-slate-800 hover:border-slate-300 hover:bg-slate-50"
              >
                Become a provider
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
