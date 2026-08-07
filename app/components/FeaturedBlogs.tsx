import Link from "next/link";
import Image from "next/image";
import { client } from "@/sanity/lib/client";
import { BLOGS_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";

export default async function FeaturedBlogs() {
  const blogs = await client.fetch(BLOGS_QUERY);

  const featuredBlogs = blogs
    .filter((blog: any) => blog.featured)
    .slice(0, 3);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center mb-12">

          <div>
            <p className="text-yellow-500 font-semibold uppercase">
              Latest Articles
            </p>

            <h2 className="text-4xl font-bold mt-2">
              Featured Blogs
            </h2>
          </div>

          <Link
            href="/blogs"
            className="text-yellow-600 font-semibold"
          >
            View All →
          </Link>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {featuredBlogs.map((blog: any) => (

            <Link
              key={blog._id}
              href={`/blogs/${blog.slug.current}`}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition"
            >

              {blog.mainImage && (

                <Image
                  src={urlFor(blog.mainImage).width(700).height(450).url()}
                  alt={blog.title}
                  width={700}
                  height={450}
                  className="w-full h-56 object-cover"
                />

              )}

              <div className="p-6">

                <span className="text-yellow-600 text-sm font-semibold">
                  {blog.category}
                </span>

                <h3 className="text-2xl font-bold mt-3">
                  {blog.title}
                </h3>

                <p className="text-slate-600 mt-4 line-clamp-3">
                  {blog.excerpt}
                </p>

              </div>

            </Link>

          ))}

        </div>

      </div>
    </section>
  );
}