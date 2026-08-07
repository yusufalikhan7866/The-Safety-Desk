import Image from "next/image";
import Link from "next/link";
import { blogs } from "../lib/blogs";

export default function BlogsPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-yellow-400">
            The Safety Desk
          </p>

          <h1 className="text-5xl font-extrabold tracking-tight md:text-6xl">
            HSE Knowledge &amp; Safety Blogs
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Practical workplace safety knowledge, incident prevention,
            environmental awareness, risk management, and HSE guidance
            for professionals and workers.
          </p>

        </div>
      </section>


      {/* Blog Cards */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow-500">
            Latest Knowledge
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
            Safety Articles
          </h2>

          <p className="mt-3 max-w-2xl text-slate-600">
            Explore practical articles designed to improve workplace
            safety awareness and strengthen HSE practices.
          </p>
        </div>


        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {blogs.map((blog) => (

            <article
              key={blog.slug}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              {/* Image */}
              <Link href={`/blogs/${blog.slug}`}>

                <div className="relative h-56 overflow-hidden">

                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-slate-950/10 transition group-hover:bg-slate-950/20" />

                  <div className="absolute left-4 top-4 rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-slate-950">
                    {blog.category}
                  </div>

                </div>

              </Link>


              {/* Content */}
              <div className="p-6">

                <div className="mb-3 flex items-center gap-3 text-xs text-slate-500">

                  <span>{blog.date}</span>

                  <span>•</span>

                  <span>{blog.readTime}</span>

                </div>


                <h3 className="text-xl font-bold leading-snug text-slate-900 transition group-hover:text-yellow-500">

                  <Link href={`/blogs/${blog.slug}`}>
                    {blog.title}
                  </Link>

                </h3>


                <p className="mt-4 line-clamp-3 text-sm leading-7 text-slate-600">
                  {blog.excerpt}
                </p>


                <Link
                  href={`/blogs/${blog.slug}`}
                  className="mt-6 inline-flex items-center font-semibold text-slate-900 transition hover:text-yellow-500"
                >
                  Read Article
                  <span className="ml-2 transition group-hover:translate-x-1">
                    →
                  </span>
                </Link>

              </div>

            </article>

          ))}

        </div>

      </section>


      {/* Bottom CTA */}
      <section className="bg-slate-900">

        <div className="mx-auto max-w-7xl px-6 py-16 text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow-400">
            The Safety Desk
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
            Safety Starts With Knowledge
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Continue exploring practical HSE resources, safety templates,
            incident information, and workplace safety guidance.
          </p>


          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <Link
              href="/resources"
              className="rounded-lg bg-yellow-400 px-7 py-3 font-semibold text-slate-950 transition hover:bg-yellow-300"
            >
              Explore Resources
            </Link>

            <Link
              href="/incidents"
              className="rounded-lg border border-slate-500 px-7 py-3 font-semibold text-white transition hover:border-white"
            >
              View Incidents
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}