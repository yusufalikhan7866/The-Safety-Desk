import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { notFound } from "next/navigation";

import {
  CalendarDays,
  Clock3,
  ArrowLeft,
  User,
  Tag,
} from "lucide-react";

import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import {
  BLOG_QUERY,
  RELATED_BLOGS_QUERY,
} from "@/sanity/lib/queries";

import ReadingProgress from "@/app/components/ReadingProgress";
import ShareButtons from "@/app/components/ShareButtons";
import TableOfContents from "@/app/components/TableOfContents";

export default async function BlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {

  const { slug } = await params;

  const blog = await client.fetch(
    BLOG_QUERY,
    { slug }
  );

  if (!blog) notFound();

  const relatedBlogs = await client.fetch(
    RELATED_BLOGS_QUERY,
    {
      slug,
      category: blog.category,
    }
  );

  return (
    <main className="bg-slate-50 min-h-screen">

      <ReadingProgress />

      {/* HERO */}

      <section className="relative h-[520px]">

        {blog.mainImage && (

          <Image
            src={urlFor(blog.mainImage)
              .width(1800)
              .height(900)
              .url()}
            alt={blog.title}
            fill
            priority
            className="object-cover"
          />

        )}

        <div className="absolute inset-0 bg-black/70" />

        <div className="absolute inset-0 flex items-center">

          <div className="max-w-6xl mx-auto px-6 w-full">

            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300"
            >
              <ArrowLeft size={18} />
              Back to Blogs
            </Link>

            <div className="flex flex-wrap gap-3 mt-8">

              {blog.category && (

                <span className="bg-yellow-400 text-black px-4 py-2 rounded-full font-semibold">

                  <Tag className="inline mr-2" size={16} />

                  {blog.category}

                </span>

              )}

            </div>

            <h1 className="text-5xl font-bold text-white mt-8 max-w-4xl">

              {blog.title}

            </h1>

            <div className="flex flex-wrap gap-8 mt-8 text-slate-200">

              {blog.author && (

                <div className="flex items-center gap-2">

                  <User size={18} />

                  {blog.author}

                </div>

              )}

              {blog.readingTime && (

                <div className="flex items-center gap-2">

                  <Clock3 size={18} />

                  {blog.readingTime}

                </div>

              )}

              {blog.publishedAt && (

                <div className="flex items-center gap-2">

                  <CalendarDays size={18} />

                  {new Date(blog.publishedAt).toLocaleDateString("en-GB")}

                </div>

              )}

            </div>

          </div>

        </div>

      </section>

      {/* CONTENT */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-4 gap-12">

          <aside className="lg:col-span-1">

            <TableOfContents headings={[]}/>

            <div className="mt-8">

              <ShareButtons title={blog.title}/>

            </div>

          </aside>

          <article className="lg:col-span-3 prose prose-lg max-w-none bg-white rounded-2xl shadow-lg p-10">

            {blog.excerpt && (

              <p className="text-xl text-slate-600">

                {blog.excerpt}

              </p>

            )}

            <PortableText value={blog.body} />
                      </article>

        </div>

        {/* RELATED BLOGS */}

        {relatedBlogs?.length > 0 && (

          <section className="mt-24">

            <h2 className="text-4xl font-bold mb-10">

              Related Articles

            </h2>

            <div className="grid md:grid-cols-3 gap-8">

              {relatedBlogs.map((item: any) => (

                <Link
                  key={item._id}
                  href={`/blogs/${item.slug.current}`}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition"
                >

                  {item.mainImage && (

                    <Image
                      src={urlFor(item.mainImage)
                        .width(700)
                        .height(450)
                        .url()}
                      alt={item.title}
                      width={700}
                      height={450}
                      className="w-full h-52 object-cover"
                    />

                  )}

                  <div className="p-6">

                    <span className="text-yellow-600 font-semibold">

                      {item.category}

                    </span>

                    <h3 className="text-2xl font-bold mt-3">

                      {item.title}

                    </h3>

                    {item.excerpt && (

                      <p className="text-slate-600 mt-4 line-clamp-3">

                        {item.excerpt}

                      </p>

                    )}

                  </div>

                </Link>

              ))}

            </div>

          </section>

        )}

      </section>

    </main>

  );

}