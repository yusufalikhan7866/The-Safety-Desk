import Link from "next/link";
import { ArrowRight, Download, FileText } from "lucide-react";

const featured = [
  ["Risk Assessment", "Risk Management", "/resources/01-Risk-Assessment.docx"],
  ["JSA — Job Safety Analysis", "Risk Management", "/resources/02-JSA-Job-Safety-Analysis.docx"],
  ["Toolbox Talk", "Training", "/resources/04-Toolbox-Talk.docx"],
];

export default function Resources() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="uppercase tracking-widest text-yellow-500 font-semibold">
              Free Downloads
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mt-3">
              Featured HSE Resources
            </h2>
            <p className="text-slate-600 mt-5 max-w-2xl">
              Download practical HSE templates including Risk Assessment,
              JSA, Toolbox Talk and more.
            </p>
          </div>
          <Link
            href="/resources"
            className="hidden md:flex items-center gap-2 font-semibold text-yellow-600 hover:text-yellow-700"
          >
            View All <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {featured.map(([title, category, file]) => (
            <article
              key={file}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition"
            >
              <div className="h-2 bg-yellow-400" />
              <div className="p-7">
                <div className="flex items-center justify-between">
                  <span className="inline-block bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {category}
                  </span>
                  <FileText className="text-slate-400" size={22} />
                </div>
                <h3 className="text-2xl font-bold mt-5">{title}</h3>
                <p className="text-slate-600 mt-3">
                  Professional editable HSE template from The Safety Desk.
                </p>
                <a
                  href={file}
                  download
                  className="mt-7 inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 px-5 py-3 rounded-lg font-semibold"
                >
                  <Download size={18} />
                  Download
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-lg"
          >
            View All Resources <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
