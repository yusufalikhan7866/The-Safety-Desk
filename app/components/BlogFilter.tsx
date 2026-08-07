"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import imageUrlBuilder from "@sanity/image-url";
import { client } from "@/sanity/lib/client";
import { CalendarDays, ArrowRight, Star } from "lucide-react";

const builder = imageUrlBuilder(client);

function urlFor(source: any) {
  return builder.image(source);
}

export default function BlogFilter({
  blogs = [],
}: {
  blogs?: any[];
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(blogs.map((b: any) => b?.category).filter(Boolean)),
    ];
  }, [blogs]);

  const filteredBlogs = blogs.filter((blog: any) => {
    const title = blog?.title ?? "";

    const matchSearch = title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || blog?.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <>
      <div className="flex flex-col md:flex-row gap-4 mb-10">
        <input
          type="text"
          placeholder="Search blogs..."
          className="border rounded-lg px-4 py-3 w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border rounded-lg px-4 py-3"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((cat: any) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {filteredBlogs.map((blog: any) => (
          <article
            key={blog._id}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition"
          >
            <Link href={`/blogs/${blog.slug.current}`}>
              {blog.mainImage && (
                <Image
                  src={urlFor(blog.mainImage).width(700).height(450).url()}
                  alt={blog.title}
                  width={700}
                  height={450}
                  className="w-full h-60 object-cover"
                />
              )}
            </Link>

            <div className="p-6">
              <div className="flex justify-between">
                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                  {blog.category}
                </span>

                {blog.featured && (
                  <span className="flex items-center gap-1 text-yellow-500">
                    <Star size={16} />
                    Featured
                  </span>
                )}
              </div>

              <h2 className="text-2xl font-bold mt-4">
                {blog.title}
              </h2>

              <p className="mt-3 text-slate-600">
                {blog.excerpt}
              </p>

              <div className="flex items-center gap-2 text-sm text-slate-500 mt-5">
  <CalendarDays size={16} />
  {new Date(blog.publishedAt).toLocaleDateString("en-GB")}
</div>

              <Link
                href={`/blogs/${blog.slug.current}`}
                className="inline-flex items-center gap-2 mt-6 bg-yellow-400 hover:bg-yellow-500 px-5 py-3 rounded-lg font-semibold"
              >
                Read Article
                <ArrowRight size={18} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}