import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Download, FileText } from "lucide-react";

import { client } from "@/sanity/lib/client";
import { RESOURCES_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";

const starterResources = [
  { title: "Risk Assessment", category: "Risk Management", description: "Identify hazards, assess risk levels and define additional controls.", file: "/resources/01-Risk-Assessment.docx" },
  { title: "JSA — Job Safety Analysis", category: "Risk Management", description: "Break a job into steps, identify hazards and establish safe controls.", file: "/resources/02-JSA-Job-Safety-Analysis.docx" },
  { title: "JHA — Job Hazard Analysis", category: "Risk Management", description: "Analyze task hazards, controls and residual risk.", file: "/resources/03-JHA-Job-Hazard-Analysis.docx" },
  { title: "Toolbox Talk", category: "Training", description: "Record toolbox talk topics, hazards, controls and actions.", file: "/resources/04-Toolbox-Talk.docx" },
  { title: "Near Miss Report", category: "Incident Management", description: "Capture near misses, potential consequences, causes and corrective actions.", file: "/resources/05-Near-Miss-Report.docx" },
  { title: "Incident Investigation", category: "Incident Management", description: "Document event sequence, causes, evidence and corrective actions.", file: "/resources/06-Incident-Investigation.docx" },
  { title: "Permit to Work", category: "Work Permits", description: "Use for controlled work authorization, precautions and permit closure.", file: "/resources/07-Permit-to-Work.docx" },
  { title: "Daily Safety Inspection", category: "Inspections", description: "Perform and record routine workplace safety inspections.", file: "/resources/08-Daily-Safety-Inspection.docx" },
  { title: "PPE Inspection Checklist", category: "Inspections", description: "Check PPE condition, fit, defects and replacement requirements.", file: "/resources/09-PPE-Inspection-Checklist.docx" },
  { title: "Fire Safety Checklist", category: "Fire Safety", description: "Inspect fire protection equipment, exits, alarms and emergency arrangements.", file: "/resources/10-Fire-Safety-Checklist.docx" },
  { title: "Environmental Inspection", category: "Environment", description: "Inspect waste, spill prevention, pollution controls and environmental records.", file: "/resources/11-Environmental-Inspection.docx" },
  { title: "Safety Observation Card", category: "Safety Culture", description: "Record safe and unsafe observations and improvement actions.", file: "/resources/12-Safety-Observation-Card.docx" },
];

export default async function ResourcesPage() {
  const sanityResources = await client.fetch(RESOURCES_QUERY);

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-slate-950 text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <p className="uppercase tracking-[0.2em] text-yellow-400 font-semibold">
            The Safety Desk
          </p>
          <h1 className="text-5xl md:text-6xl font-extrabold mt-4">
            HSE Resources
          </h1>
          <p className="text-slate-300 text-lg md:text-xl mt-6 max-w-3xl leading-8">
            Free, practical HSE templates, checklists, forms, permits,
            investigation documents and workplace safety resources.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-yellow-600 font-semibold uppercase tracking-widest">
              Free Downloads
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">
              Ready-to-use HSE Templates
            </h2>
          </div>
          <span className="hidden md:inline-flex rounded-full bg-emerald-100 text-emerald-800 px-4 py-2 text-sm font-semibold">
            12 starter templates
          </span>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {starterResources.map((resource) => (
            <article
              key={resource.file}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition overflow-hidden"
            >
              <div className="h-2 bg-yellow-400" />
              <div className="p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex rounded-full bg-yellow-100 text-yellow-800 px-3 py-1 text-xs font-bold">
                    {resource.category}
                  </span>
                  <FileText size={22} className="text-slate-400" />
                </div>

                <h3 className="text-xl font-bold text-slate-900 mt-5">
                  {resource.title}
                </h3>
                <p className="text-slate-600 mt-3 leading-7">
                  {resource.description}
                </p>

                <a
                  href={resource.file}
                  download
                  className="mt-7 inline-flex items-center gap-2 rounded-lg bg-yellow-400 hover:bg-yellow-500 text-black px-5 py-3 font-semibold transition"
                >
                  <Download size={18} />
                  Download Template
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {sanityResources.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <div className="border-t border-slate-200 pt-16">
            <p className="text-yellow-600 font-semibold uppercase tracking-widest">
              More Resources
            </p>
            <h2 className="text-3xl font-bold text-slate-900 mt-2 mb-10">
              Resources from The Safety Desk
            </h2>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {sanityResources.map((resource: any) => (
                <article
                  key={resource._id}
                  className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
                >
                  {resource.thumbnail && (
                    <Image
                      src={urlFor(resource.thumbnail).width(700).height(450).url()}
                      alt={resource.title}
                      width={700}
                      height={450}
                      className="w-full h-52 object-cover"
                    />
                  )}
                  <div className="p-6">
                    <span className="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {resource.category}
                    </span>
                    <h3 className="text-xl font-bold mt-4">{resource.title}</h3>
                    <p className="text-slate-600 mt-3 line-clamp-3">
                      {resource.description}
                    </p>
                    <div className="flex gap-3 mt-6">
                      {resource.downloadFile?.asset?.url && (
                        <a
                          href={resource.downloadFile.asset.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 px-4 py-3 rounded-lg font-semibold"
                        >
                          <Download size={18} />
                          Download
                        </a>
                      )}
                      {resource.slug?.current && (
                        <Link
                          href={`/resources/${resource.slug.current}`}
                          className="inline-flex items-center gap-2 border border-slate-300 hover:bg-slate-100 px-4 py-3 rounded-lg font-semibold"
                        >
                          Details
                          <ArrowRight size={18} />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
