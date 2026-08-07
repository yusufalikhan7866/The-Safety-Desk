"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { urlFor } from "@/sanity/lib/image";

export default function IncidentList({
  incidents,
}: {
  incidents: any[];
}) {
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("");
  const [severity, setSeverity] = useState("");

  const filtered = useMemo(() => {
    return incidents.filter((incident) => {
      const query = search.toLowerCase();

      const matchesSearch =
        incident.title?.toLowerCase().includes(query) ||
        incident.summary?.toLowerCase().includes(query) ||
        incident.location?.toLowerCase().includes(query);

      const matchesIndustry =
        !industry || incident.industry === industry;

      const matchesSeverity =
        !severity || incident.severity === severity;

      return (
        matchesSearch &&
        matchesIndustry &&
        matchesSeverity
      );
    });
  }, [incidents, search, industry, severity]);

  return (
    <>
      {/* Filters */}

      <div className="bg-white rounded-xl shadow-md p-6 mb-12">

        <div className="grid lg:grid-cols-3 gap-4">

          <div className="relative">

            <Search
              size={18}
              className="absolute left-4 top-4 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search incident..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border rounded-lg pl-11 pr-4 py-3"
            />

          </div>

          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="border rounded-lg px-4 py-3"
          >
            <option value="">All Industries</option>

            <option>Construction</option>
            <option>Oil & Gas</option>
            <option>Manufacturing</option>
            <option>Electrical</option>
            <option>Chemical</option>
            <option>Mining</option>
            <option>Logistics</option>
            <option>General Industry</option>

          </select>

          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value)}
            className="border rounded-lg px-4 py-3"
          >
            <option value="">All Severity</option>

            <option>Near Miss</option>
            <option>Minor</option>
            <option>Major</option>
            <option>Fatal</option>

          </select>

        </div>

      </div>

      {/* Cards */}

      {filtered.length === 0 ? (

        <div className="text-center py-24">

          <h2 className="text-3xl font-bold">
            No Incident Found
          </h2>

          <p className="text-slate-500 mt-4">
            Try changing your search or filters.
          </p>

        </div>

      ) : (

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

          {filtered.map((incident) => (

            <article
              key={incident._id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition duration-300"
            >

              {incident.image && (

                <Image
                  src={urlFor(incident.image).width(900).url()}
                  alt={incident.title}
                  width={900}
                  height={600}
                  className="w-full h-56 object-cover"
                />

              )}

              <div className="p-6">

                <div className="flex justify-between mb-4">

                  <span className="text-blue-600 text-sm font-semibold">
                    {incident.industry}
                  </span>

                  <span className="bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full">
                    {incident.severity}
                  </span>

                </div>

                <h2 className="text-2xl font-bold mb-4">
                  {incident.title}
                </h2>

                <p className="text-slate-600 line-clamp-3">
                  {incident.summary}
                </p>

                <div className="mt-5 text-sm text-slate-500 space-y-1">

                  <p>{incident.location}</p>

                  {incident.incidentDate && (
                    <p>
                      {new Date(
                        incident.incidentDate
                      ).toLocaleDateString("en-GB")}
                    </p>
                  )}

                </div>

                <Link
                  href={`/incidents/${incident.slug.current}`}
                  className="inline-block mt-6 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-5 py-3 rounded-lg"
                >
                  Read Case Study →
                </Link>

              </div>

            </article>

          ))}

        </div>

      )}
    </>
  );
}