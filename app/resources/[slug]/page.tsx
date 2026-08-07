import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Download, ArrowLeft, Folder } from "lucide-react";

import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import {
  RESOURCE_QUERY,
  RESOURCES_QUERY,
} from "@/sanity/lib/queries";

export default async function ResourcePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const resource = await client.fetch(RESOURCE_QUERY, { slug });

  if (!resource) notFound();

  const relatedResources = await client.fetch(RESOURCES_QUERY);

  const related = relatedResources
    .filter((item: any) => item.slug.current !== slug)
    .slice(0, 3);

  return (
    <main className="bg-slate-50 min-h-screen">

      <section className="max-w-6xl mx-auto px-6 py-16">

        <Link
          href="/resources"
          className="inline-flex items-center gap-2 text-yellow-600 hover:text-yellow-700 font-semibold"
        >
          <ArrowLeft size={18} />
          Back to Resources
        </Link>

        <div className="grid lg:grid-cols-2 gap-12 mt-10">

          <div>
            {resource.thumbnail && (
              <Image
                src={urlFor(resource.thumbnail)
                  .width(900)
                  .height(700)
                  .url()}
                alt={resource.title}
                width={900}
                height={700}
                className="rounded-2xl shadow-lg"
              />
            )}
          </div>

          <div>

            <span className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-semibold">
              <Folder size={18} />
              {resource.category}
            </span>

            <h1 className="text-5xl font-bold mt-6">
              {resource.title}
            </h1>

            <p className="text-slate-600 text-lg mt-8 leading-8">
              {resource.description}
            </p>

            {resource.downloadFile?.asset?.url && (
              <a
                href={resource.downloadFile.asset.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 mt-10 bg-yellow-400 hover:bg-yellow-500 px-8 py-4 rounded-xl font-bold"
              >
                <Download size={20} />
                Download Resource
              </a>
            )}

          </div>

        </div>

      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">

        <h2 className="text-4xl font-bold mb-10">
          Related Resources
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {related.map((item: any) => (

            <Link
              key={item._id}
              href={`/resources/${item.slug.current}`}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
            >

              {item.thumbnail && (
                <Image
                  src={urlFor(item.thumbnail)
                    .width(700)
                    .height(450)
                    .url()}
                  alt={item.title}
                  width={700}
                  height={450}
                  className="w-full h-48 object-cover"
                />
              )}

              <div className="p-5">

                <span className="text-sm text-yellow-600 font-semibold">
                  {item.category}
                </span>

                <h3 className="text-xl font-bold mt-3">
                  {item.title}
                </h3>

              </div>

            </Link>

          ))}

        </div>

      </section>

    </main>
  );
}