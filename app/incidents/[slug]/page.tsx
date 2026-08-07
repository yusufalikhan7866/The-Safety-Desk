import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { notFound } from "next/navigation";
import {
  CalendarDays,
  MapPin,
  ArrowLeft,
  Building2,
  TriangleAlert,
} from "lucide-react";

import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import {
  INCIDENT_QUERY,
  
  RELATED_INCIDENTS_QUERY,
} from "@/sanity/lib/queries";

export default async function IncidentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const incident = await client.fetch(INCIDENT_QUERY, { slug });

  if (!incident) notFound();

  const relatedIncidents = await client.fetch(
    RELATED_INCIDENTS_QUERY,
    {
      slug,
      industry: incident.industry,
    }
  );

  return (
    <main className="bg-slate-50 min-h-screen">
      {/* HERO */}
      <section className="relative h-[520px]">
        {incident.image && (
          <Image
            src={urlFor(incident.image).width(1800).height(900).url()}
            alt={incident.title}
            fill
            priority
            className="object-cover"
          />
        )}

        <div className="absolute inset-0 bg-black/70" />

        <div className="absolute inset-0 flex items-center">
          <div className="max-w-6xl mx-auto px-6 w-full">
            <Link
              href="/incidents"
              className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300"
            >
              <ArrowLeft size={18} />
              Back to Incidents
            </Link>

            <div className="flex flex-wrap gap-3 mt-8">
              {incident.industry && (
                <span className="bg-blue-600 text-white px-4 py-2 rounded-full">
                  <Building2 className="inline mr-2" size={16} />
                  {incident.industry}
                </span>
              )}

              {incident.incidentType && (
                <span className="bg-slate-700 text-white px-4 py-2 rounded-full">
                  {incident.incidentType}
                </span>
              )}

              {incident.severity && (
                <span
                  className={`px-4 py-2 rounded-full font-semibold ${
                    incident.severity === "Fatal"
                      ? "bg-red-600 text-white"
                      : incident.severity === "Major"
                      ? "bg-orange-500 text-white"
                      : incident.severity === "Minor"
                      ? "bg-yellow-400 text-black"
                      : "bg-green-500 text-white"
                  }`}
                >
                  <TriangleAlert className="inline mr-2" size={16} />
                  {incident.severity}
                </span>
              )}
            </div>

            <h1 className="text-5xl font-bold text-white mt-8">
              {incident.title}
            </h1>

            <div className="flex flex-wrap gap-6 mt-8 text-slate-200">
              {incident.incidentDate && (
                <div className="flex items-center gap-2">
                  <CalendarDays size={18} />
                  {new Date(incident.incidentDate).toLocaleDateString("en-GB")}
                </div>
              )}

              {incident.location && (
                <div className="flex items-center gap-2">
                  <MapPin size={18} />
                  {incident.location}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        {incident.summary && (
          <div className="bg-white rounded-xl shadow p-8 mb-10">
            <h2 className="text-3xl font-bold mb-6">Summary</h2>
            <p className="text-lg text-slate-700 leading-8">
              {incident.summary}
            </p>
          </div>
        )}

        {incident.rootCause && (
          <div className="bg-red-50 border-l-4 border-red-500 rounded-xl p-8 mb-10">
            <h2 className="text-3xl font-bold text-red-700 mb-6">
              Root Cause
            </h2>

            <article className="prose prose-lg max-w-none">
              <PortableText value={incident.rootCause} />
            </article>
          </div>
        )}

        {incident.correctiveActions && (
          <div className="bg-green-50 border-l-4 border-green-600 rounded-xl p-8 mb-10">
            <h2 className="text-3xl font-bold text-green-700 mb-6">
              Corrective Actions
            </h2>

            <article className="prose prose-lg max-w-none">
              <PortableText value={incident.correctiveActions} />
            </article>
          </div>
        )}

        {incident.lessonsLearned && (
          <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-xl p-8 mb-10">
            <h2 className="text-3xl font-bold text-yellow-700 mb-6">
              Lessons Learned
            </h2>

            <article className="prose prose-lg max-w-none">
              <PortableText value={incident.lessonsLearned} />
            </article>
          </div>
        )}

        {incident.references?.length > 0 && (
          <div className="bg-white rounded-xl shadow p-8 mb-16">
            <h2 className="text-3xl font-bold mb-6">
              References
            </h2>

            <ul className="list-disc ml-6 space-y-2">
              {incident.references.map((ref: string, index: number) => (
                <li key={index}>{ref}</li>
              ))}
            </ul>
          </div>
        )}

        {relatedIncidents.length > 0 && (
          <div>
            <h2 className="text-4xl font-bold mb-10">
              Related Incident Case Studies
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {relatedIncidents.map((item: any) => (
                <Link
                  key={item._id}
                  href={`/incidents/${item.slug.current}`}
                  className="bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden"
                >
                  {item.image && (
                    <Image
                      src={urlFor(item.image).width(800).url()}
                      alt={item.title}
                      width={800}
                      height={450}
                      className="w-full h-48 object-cover"
                    />
                  )}

                  <div className="p-6">
                    <span className="text-sm text-red-600 font-semibold">
                      {item.severity}
                    </span>

                    <h3 className="text-xl font-bold mt-3">
                      {item.title}
                    </h3>

                    {item.incidentDate && (
                      <p className="text-sm text-slate-500 mt-4">
                        {new Date(item.incidentDate).toLocaleDateString(
                          "en-GB"
                        )}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}