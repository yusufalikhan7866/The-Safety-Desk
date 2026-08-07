import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, ArrowRight, Search } from "lucide-react";

const incidents = [
  {
    title: "Workplace Fire Incident",
    description:
      "Understanding the causes, contributing factors and preventive measures following a workplace fire incident.",
    category: "Fire Safety",
    image: "/images/fire.jpg",
    href: "/incidents/workplace-fire-incident",
  },
  {
    title: "Near Miss Incident",
    description:
      "Why near-miss reporting matters and how organizations can use lessons learned to prevent serious incidents.",
    category: "Near Miss",
    image: "/images/blog3.jpg",
    href: "/incidents/near-miss-incident",
  },
  {
    title: "Industrial Safety Incident",
    description:
      "An overview of common industrial hazards, incident causes and practical controls for safer operations.",
    category: "Industrial Safety",
    image: "/images/blog6.jpg",
    href: "/incidents/industrial-safety-incident",
  },
  {
    title: "Incident Investigation",
    description:
      "Learn the fundamental steps involved in investigating workplace incidents and identifying root causes.",
    category: "Investigation",
    image: "/images/blog4.jpg",
    href: "/incidents/incident-investigation",
  },
];

export default function IncidentsPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24">

          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-400">
            The Safety Desk
          </p>

          <h1 className="mt-4 text-5xl font-extrabold md:text-6xl">
            Safety Incidents
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Learn from workplace incidents, near misses and safety events.
            Understanding what happened can help prevent similar incidents
            from happening again.
          </p>

        </div>
      </section>


      {/* Intro */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-8 md:grid-cols-3">

          <div className="rounded-2xl bg-white p-7 shadow-sm">

            <div className="mb-5 inline-flex rounded-lg bg-yellow-400 p-3">
              <AlertTriangle
                size={24}
                className="text-slate-950"
              />
            </div>

            <h2 className="text-xl font-bold text-slate-900">
              Incident Awareness
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              Understand incidents and their potential consequences.
            </p>

          </div>


          <div className="rounded-2xl bg-white p-7 shadow-sm">

            <div className="mb-5 inline-flex rounded-lg bg-yellow-400 p-3">
              <Search
                size={24}
                className="text-slate-950"
              />
            </div>

            <h2 className="text-xl font-bold text-slate-900">
              Root Cause
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              Look beyond the immediate event and understand contributing
              factors and root causes.
            </p>

          </div>


          <div className="rounded-2xl bg-white p-7 shadow-sm">

            <div className="mb-5 inline-flex rounded-lg bg-yellow-400 p-3">
              <ArrowRight
                size={24}
                className="text-slate-950"
              />
            </div>

            <h2 className="text-xl font-bold text-slate-900">
              Lessons Learned
            </h2>

            <p className="mt-3 leading-7 text-slate-600">
              Convert incident lessons into effective preventive actions.
            </p>

          </div>

        </div>

      </section>


      {/* Incident Cards */}
      <section className="mx-auto max-w-7xl px-6 pb-24">

        <div className="mb-10">

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-600">
            Incident Library
          </p>

          <h2 className="mt-3 text-4xl font-extrabold text-slate-900">
            Latest Safety Incidents
          </h2>

        </div>


        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {incidents.map((incident) => (
            <article
              key={incident.title}
              className="overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              <div className="relative h-52 bg-slate-200">

                <Image
                  src={incident.image}
                  alt={incident.title}
                  fill
                  className="object-cover"
                />

                <div className="absolute left-4 top-4 rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-slate-950">
                  {incident.category}
                </div>

              </div>


              <div className="p-6">

                <h3 className="text-xl font-bold text-slate-900">
                  {incident.title}
                </h3>

                <p className="mt-3 line-clamp-4 text-sm leading-6 text-slate-600">
                  {incident.description}
                </p>

                <Link
                  href={incident.href}
                  className="mt-6 inline-flex items-center gap-2 font-bold text-slate-900 hover:text-yellow-600"
                >
                  Read Incident
                  <ArrowRight size={17} />
                </Link>

              </div>

            </article>
          ))}

        </div>

      </section>


      {/* CTA */}
      <section className="bg-yellow-400">

        <div className="mx-auto max-w-7xl px-6 py-16">

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

            <div>

              <h2 className="text-3xl font-extrabold text-slate-950">
                Learn From Every Incident
              </h2>

              <p className="mt-2 max-w-2xl text-slate-800">
                Safety improves when organizations learn from what happened
                and take action before the next incident.
              </p>

            </div>

            <Link
              href="/contact"
              className="inline-flex w-fit items-center gap-2 rounded-lg bg-slate-950 px-7 py-4 font-bold text-white transition hover:bg-slate-800"
            >
              Contact The Safety Desk
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}