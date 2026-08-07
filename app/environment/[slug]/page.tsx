import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { ArrowLeft } from "lucide-react";

import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import {
  ENVIRONMENT_SINGLE_QUERY,
  ENVIRONMENT_QUERY,
} from "@/sanity/lib/queries";

export default async function EnvironmentArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const article = await client.fetch(
    ENVIRONMENT_SINGLE_QUERY,
    { slug }
  );

  if (!article) notFound();

  const posts = await client.fetch(ENVIRONMENT_QUERY);

  const related = posts
    .filter((item: any) => item.slug.current !== slug)
    .slice(0, 3);

  return (
    <main className="bg-slate-50 min-h-screen">
      <section className="max-w-6xl mx-auto px-6 py-16">

        <Link
          href="/environment"
          className="inline-flex items-center gap-2 text-green-700 hover:text-green-800 font-semibold"
        >
          <ArrowLeft size={18} />
          Back to Environment
        </Link>

        <div className="mt-10">

          {article.image && (
            <Image
              src={urlFor(article.image)
                .width(1400)
                .height(700)
                .url()}
              alt={article.title}
              width={1400}
              height={700}
              className="rounded-2xl shadow-lg"
            />
          )}

          <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full mt-8 font-semibold">
            {article.category}
          </span>

          <h1 className="text-5xl font-bold mt-6">
            {article.title}
          </h1>

          <p className="text-xl text-slate-600 mt-8">
            {article.excerpt}
          </p>

          <article className="prose prose-lg max-w-none mt-12">
            <PortableText value={article.body} />
          </article>

        </div>

        {related.length > 0 && (
          <div className="mt-24">

            <h2 className="text-4xl font-bold mb-10">
              Related Articles
            </h2>

            <div className="grid md:grid-cols-3 gap-8">

              {related.map((item: any) => (
                <Link
                  key={item._id}
                  href={`/environment/${item.slug.current}`}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition"
                >

                  {item.image && (
                    <Image
                      src={urlFor(item.image)
                        .width(700)
                        .height(450)
                        .url()}
                      alt={item.title}
                      width={700}
                      height={450}
                      className="w-full h-48 object-cover"
                    />
                  )}

                  <div className="p-6">

                    <span className="text-sm text-green-700 font-semibold">
                      {item.category}
                    </span>

                    <h3 className="text-xl font-bold mt-3">
                      {item.title}
                    </h3>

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