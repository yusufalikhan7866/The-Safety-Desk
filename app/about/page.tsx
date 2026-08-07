import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Leaf,
  FileCheck,
  BookOpen,
  ArrowRight,
} from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">

          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-400">
            About The Safety Desk
          </p>

          <h1 className="mt-4 max-w-4xl text-5xl font-extrabold leading-tight md:text-6xl">
            Safety Starts With Knowledge
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            The Safety Desk is a practical HSE knowledge platform focused on
            workplace safety, incident prevention, environmental protection,
            and safety awareness.
          </p>

        </div>
      </section>


      {/* About */}
      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow-500">
              Who We Are
            </p>

            <h2 className="mt-3 text-4xl font-bold text-slate-900">
              Practical HSE Knowledge for Everyone
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              The Safety Desk was created to make health, safety and
              environmental knowledge easier to understand and apply in
              real workplaces.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              Our goal is to share practical information about workplace
              hazards, risk assessment, incident investigation, environmental
              protection, safety procedures and preventive measures.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              Through articles, downloadable HSE templates, safety resources
              and future video content, The Safety Desk aims to help workers,
              supervisors, safety professionals and organizations build a
              stronger safety culture.
            </p>
          </div>


          <div className="relative h-[420px] overflow-hidden rounded-2xl shadow-xl">

            <Image
              src="/images/hero-bg.jpg"
              alt="Workplace safety"
              fill
              className="object-cover"
            />

            <div className="absolute inset-0 bg-slate-950/30" />

            <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-slate-950/80 p-6 backdrop-blur-sm">

              <p className="text-2xl font-bold text-white">
                Safety Today,
              </p>

              <p className="text-2xl font-bold text-yellow-400">
                Secure Tomorrow
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* Mission */}
      <section className="bg-white py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-3xl text-center">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow-500">
              Our Mission
            </p>

            <h2 className="mt-3 text-4xl font-bold text-slate-900">
              Building a Stronger Safety Culture
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              We believe safety knowledge should be practical, accessible
              and easy to apply. Every lesson learned can help prevent the
              next incident.
            </p>

          </div>


          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">

              <ShieldCheck className="text-yellow-500" size={38} />

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Workplace Safety
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Practical guidance for identifying hazards and preventing
                workplace injuries.
              </p>

            </div>


            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">

              <FileCheck className="text-yellow-500" size={38} />

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Risk Management
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Resources and tools for risk assessment, JSA, inspections
                and safety planning.
              </p>

            </div>


            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">

              <Leaf className="text-yellow-500" size={38} />

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Environment
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Environmental awareness, protection and responsible workplace
                practices.
              </p>

            </div>


            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">

              <BookOpen className="text-yellow-500" size={38} />

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Safety Knowledge
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Easy-to-understand articles and educational resources for
                continuous learning.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="bg-slate-900 py-16">

        <div className="mx-auto max-w-4xl px-6 text-center">

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Ready to Improve Your Safety Knowledge?
          </h2>

          <p className="mt-4 leading-7 text-slate-300">
            Explore our HSE resources, read practical safety articles and
            continue learning with The Safety Desk.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <Link
              href="/resources"
              className="inline-flex items-center gap-2 rounded-lg bg-yellow-400 px-7 py-3 font-semibold text-slate-950 transition hover:bg-yellow-300"
            >
              Explore Resources
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-500 px-7 py-3 font-semibold text-white transition hover:border-white"
            >
              Read Safety Blogs
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}