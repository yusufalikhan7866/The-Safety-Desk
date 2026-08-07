import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, ShieldCheck } from "lucide-react";

const topics = [
  {
    title: "Environmental Protection",
    description:
      "Practical guidance for preventing pollution, protecting natural resources and improving environmental performance.",
    image: "/images/blog4.jpg",
    href: "/environment/environmental-protection",
  },
  {
    title: "Waste Management",
    description:
      "Learn about waste segregation, storage, handling, disposal and reduction practices in the workplace.",
    image: "/images/blog5.jpg",
    href: "/environment/waste-management",
  },
  {
    title: "Pollution Prevention",
    description:
      "Understand practical measures for controlling air, water, soil and other forms of environmental pollution.",
    image: "/images/blog6.jpg",
    href: "/environment/pollution-prevention",
  },
];

export default function EnvironmentPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="relative overflow-hidden bg-emerald-950 text-white">
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative mx-auto max-w-7xl px-6 py-24">

          <div className="max-w-4xl">

            <div className="mb-6 flex items-center gap-3">
              <Leaf className="text-yellow-400" size={28} />

              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-400">
                The Safety Desk
              </p>
            </div>

            <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
              Environmental
              <br />
              <span className="text-yellow-400">
                Safety
              </span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-emerald-50 md:text-xl">
              Learn about sustainability, environmental compliance,
              pollution prevention, waste management, ISO 14001 and
              environmental protection.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                href="/blogs"
                className="inline-flex items-center gap-2 rounded-lg bg-yellow-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-yellow-300"
              >
                Explore Articles
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/contact"
                className="rounded-lg border border-white/70 px-7 py-4 font-semibold text-white transition hover:bg-white hover:text-slate-950"
              >
                Contact Us
              </Link>

            </div>

          </div>

        </div>
      </section>


      {/* Topics */}
      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="mb-12 max-w-3xl">

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
            Environmental Knowledge
          </p>

          <h2 className="mt-3 text-4xl font-extrabold text-slate-900">
            Explore Environmental Safety Topics
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Build practical knowledge about environmental responsibilities,
            pollution prevention, waste control and sustainable workplace
            practices.
          </p>

        </div>


        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {topics.map((topic) => (
            <article
              key={topic.title}
              className="overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              <div className="relative h-56 bg-emerald-900">

                <Image
                  src={topic.image}
                  alt={topic.title}
                  fill
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-black/20" />

                <div className="absolute left-5 top-5 rounded-full bg-yellow-400 p-3">
                  <Leaf
                    size={20}
                    className="text-slate-950"
                  />
                </div>

              </div>


              <div className="p-7">

                <h3 className="text-2xl font-bold text-slate-900">
                  {topic.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {topic.description}
                </p>

                <Link
                  href={topic.href}
                  className="mt-6 inline-flex items-center gap-2 font-bold text-emerald-700 hover:text-emerald-900"
                >
                  Learn More
                  <ArrowRight size={17} />
                </Link>

              </div>

            </article>
          ))}

        </div>

      </section>


      {/* Compliance section */}
      <section className="bg-slate-950 py-20 text-white">

        <div className="mx-auto max-w-7xl px-6">

          <div className="grid gap-10 md:grid-cols-2 md:items-center">

            <div>

              <div className="mb-5 inline-flex rounded-xl bg-yellow-400 p-3">
                <ShieldCheck
                  size={28}
                  className="text-slate-950"
                />
              </div>

              <h2 className="text-4xl font-extrabold">
                Environmental Compliance Matters
              </h2>

              <p className="mt-6 max-w-2xl leading-8 text-slate-300">
                Effective environmental management helps organizations
                reduce environmental impact, meet applicable requirements
                and create safer, more sustainable workplaces.
              </p>

            </div>


            <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8">

              <h3 className="text-2xl font-bold">
                Key Areas
              </h3>

              <ul className="mt-6 space-y-4 text-slate-300">

                <li>✓ Waste management and segregation</li>
                <li>✓ Pollution prevention and control</li>
                <li>✓ Environmental aspects and impacts</li>
                <li>✓ Emergency environmental response</li>
                <li>✓ ISO 14001 awareness</li>

              </ul>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}