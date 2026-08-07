import Image from "next/image";
import Link from "next/link";
import { Play, CalendarDays } from "lucide-react";

import { client } from "@/sanity/lib/client";
import { VIDEOS_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";

export default async function VideosPage() {
  const videos = await client.fetch(VIDEOS_QUERY);

  return (
    <main className="bg-slate-50 min-h-screen">
      {/* Hero */}
      <section className="bg-slate-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <p className="uppercase tracking-widest text-yellow-400">
            The Safety Desk
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mt-4">
            Safety Videos
          </h1>

          <p className="text-slate-300 text-xl mt-6 max-w-3xl">
            Watch HSE training videos, incident investigations,
            workplace safety awareness and environmental safety
            content.
          </p>
        </div>
      </section>

      {/* Videos */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        {videos.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-3xl font-bold text-slate-700">
              No Videos Found
            </h2>

            <p className="text-slate-500 mt-4">
              Add some videos in Sanity Studio.
            </p>
          </div>
        ) : (
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((video: any) => (
              <article
                key={video._id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
              >
                <Link href={`/videos/${video._id}`}>
                  <div className="relative">
                    {video.thumbnail && (
                      <Image
                        src={urlFor(video.thumbnail)
                          .width(700)
                          .height(450)
                          .url()}
                        alt={video.title}
                        width={700}
                        height={450}
                        className="w-full h-56 object-cover"
                      />
                    )}

                    <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <div className="bg-red-600 rounded-full p-5">
                        <Play
                          size={34}
                          className="text-white fill-white"
                        />
                      </div>
                    </div>
                  </div>
                </Link>

                <div className="p-6">
                  <h2 className="text-2xl font-bold">
                    {video.title}
                  </h2>

                  <p className="text-slate-600 mt-4 line-clamp-3">
                    {video.description}
                  </p>

                  {video.publishedAt && (
                    <div className="flex items-center gap-2 mt-6 text-sm text-slate-500">
                      <CalendarDays size={16} />
                      {new Date(
                        video.publishedAt
                      ).toLocaleDateString("en-GB")}
                    </div>
                  )}

                  <Link
                    href={`/videos/${video._id}`}
                    className="inline-flex items-center gap-2 mt-8 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg font-semibold transition"
                  >
                    <Play size={18} />
                    Watch Video
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}