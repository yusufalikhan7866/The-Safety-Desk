import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";

const results = [
  {
    type: "Blog",
    title: "What Is a Risk Assessment?",
    description:
      "A practical guide to identifying hazards, evaluating risks and implementing effective control measures.",
    href: "/blogs/what-is-a-risk-assessment",
  },
  {
    type: "Blog",
    title: "Job Safety Analysis (JSA): Complete Guide",
    description:
      "Learn how to break a job into steps, identify hazards and establish safe working controls.",
    href: "/blogs/job-safety-analysis-jsa",
  },
  {
    type: "Blog",
    title: "How to Conduct an Effective Toolbox Talk",
    description:
      "Practical tips for delivering short, focused toolbox talks that workers can understand and apply.",
    href: "/blogs/how-to-conduct-an-effective-toolbox-talk",
  },
  {
    type: "Incident",
    title: "Incident Investigation",
    description:
      "Understand the essential steps involved in conducting an effective workplace incident investigation.",
    href: "/incidents/incident-investigation",
  },
  {
    type: "Resource",
    title: "Risk Assessment Template",
    description:
      "A practical HSE resource for identifying hazards, assessing risks and defining control measures.",
    href: "/resources/risk-assessment",
  },
  {
    type: "Resource",
    title: "Job Safety Analysis Template",
    description:
      "Use this resource to systematically identify hazards and controls for individual job steps.",
    href: "/resources/job-safety-analysis",
  },
];

export default function SearchPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">

          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-400">
            The Safety Desk
          </p>

          <h1 className="mt-4 text-5xl font-extrabold md:text-6xl">
            Search HSE Knowledge
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Find safety articles, incident information and useful HSE
            resources in one place.
          </p>

        </div>
      </section>


      {/* Search */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        <form
          action="/search"
          method="GET"
          className="mx-auto flex max-w-4xl gap-3"
        >

          <div className="relative flex-1">

            <Search
              size={21}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              name="q"
              placeholder="Search risk assessment, JSA, incidents..."
              className="w-full rounded-xl border border-slate-300 bg-white py-4 pl-12 pr-4 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
            />

          </div>

          <button
            type="submit"
            className="rounded-xl bg-yellow-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-yellow-300"
          >
            Search
          </button>

        </form>


        {/* Results */}
        <div className="mt-16">

          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-yellow-600">
              Explore
            </p>

            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
              HSE Knowledge & Resources
            </h2>
          </div>


          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {results.map((result) => (
              <article
                key={`${result.type}-${result.title}`}
                className="rounded-2xl bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                <span className="inline-block rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-slate-950">
                  {result.type}
                </span>

                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {result.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {result.description}
                </p>

                <Link
                  href={result.href}
                  className="mt-6 inline-flex items-center gap-2 font-bold text-slate-900 hover:text-yellow-600"
                >
                  View Content
                  <ArrowRight size={17} />
                </Link>

              </article>
            ))}

          </div>

        </div>

      </section>

    </main>
  );
}