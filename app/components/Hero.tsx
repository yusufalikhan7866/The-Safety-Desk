import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-96px)] overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/hero-bg.jpg"
        alt="The Safety Desk workplace safety"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-slate-950/70" />

      {/* Subtle Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/30" />

      {/* Content */}
      <div className="relative z-10 min-h-[calc(100vh-96px)] flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 py-20">

          {/* Category Line */}
          <p className="mb-6 max-w-4xl text-sm md:text-base uppercase tracking-[0.18em] text-yellow-400 font-semibold">
            Workplace Safety • Incident Investigation • Environmental Protection
          </p>

          {/* Main Heading */}
          <h1 className="max-w-4xl text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[0.95] tracking-tight text-white">
            Safety Today,
            <br />
            <span className="text-yellow-400">
              Secure Tomorrow
            </span>
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-2xl text-base sm:text-lg md:text-xl leading-8 text-slate-200">
            The Safety Desk is your trusted source for practical HSE
            knowledge, incident analysis, environmental awareness, and
            workplace safety guidance through blogs, videos, and educational
            resources.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-4">

            <Link
              href="/videos"
              className="inline-flex items-center justify-center rounded-lg bg-yellow-400 px-7 py-3.5 font-semibold text-black shadow-lg transition-all duration-300 hover:bg-yellow-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Watch Videos
            </Link>

            <Link
              href="/blogs"
              className="inline-flex items-center justify-center rounded-lg border border-white/80 bg-white/5 px-7 py-3.5 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-slate-950 hover:-translate-y-1"
            >
              Explore Articles
            </Link>

          </div>

        </div>
      </div>
    </section>
  );
}