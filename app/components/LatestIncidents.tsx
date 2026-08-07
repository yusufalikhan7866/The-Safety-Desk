import Link from "next/link";
import Image from "next/image";
import { client } from "@/sanity/lib/client";
import { INCIDENTS_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";

export default async function LatestIncidents() {
  const incidents = await client.fetch(INCIDENTS_QUERY);

  return (
    <section className="py-20 bg-slate-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center mb-10">

          <h2 className="text-4xl font-bold">
            Latest Incidents
          </h2>

          <Link
            href="/incidents"
            className="text-yellow-600 font-semibold"
          >
            View All →
          </Link>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {incidents.slice(0,3).map((incident:any)=>(
            <Link
              key={incident._id}
              href={`/incidents/${incident.slug.current}`}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition"
            >

              {incident.image && (

                <Image
                  src={urlFor(incident.image).width(600).height(350).url()}
                  alt={incident.title}
                  width={600}
                  height={350}
                  className="w-full h-56 object-cover"
                />

              )}

              <div className="p-6">

                <span className="text-yellow-600 font-semibold">
                  {incident.industry}
                </span>

                <h3 className="text-2xl font-bold mt-2">
                  {incident.title}
                </h3>

                <p className="text-slate-600 mt-4 line-clamp-3">
                  {incident.summary}
                </p>

              </div>

            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}