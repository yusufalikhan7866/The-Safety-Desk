import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  CalendarDays,
} from "lucide-react";

import { client } from "@/sanity/lib/client";
import { VIDEOS_QUERY } from "@/sanity/lib/queries";

export default async function VideoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const videos = await client.fetch(VIDEOS_QUERY);

  const video = videos.find((v: any) => v._id === id);

  if (!video) notFound();

  const relatedVideos = videos
    .filter((v: any) => v._id !== id)
    .slice(0, 3);

  let youtubeId = "";

  if (video.youtubeUrl?.includes("watch?v=")) {
    youtubeId = video.youtubeUrl
      .split("v=")[1]
      .split("&")[0];
  } else if (video.youtubeUrl?.includes("youtu.be/")) {
    youtubeId = video.youtubeUrl.split("youtu.be/")[1];
  }

  return (
    <main className="bg-slate-50 min-h-screen">
      <section className="max-w-6xl mx-auto px-6 py-16">

        <Link
          href="/videos"
          className="inline-flex items-center gap-2 text-yellow-600 hover:text-yellow-700 font-semibold"
        >
          <ArrowLeft size={18} />
          Back to Videos
        </Link>

        <div className="mt-10">

          <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src={`https://www.youtube.com/embed/${youtubeId}`}
              title={video.title}
              className="w-full h-full"
              allowFullScreen
            />
          </div>

          <h1 className="text-5xl font-bold mt-10">
            {video.title}
          </h1>

          {video.publishedAt && (
            <div className="flex items-center gap-2 mt-4 text-slate-500">
              <CalendarDays size={18} />
              {new Date(
                video.publishedAt
              ).toLocaleDateString("en-GB")}
            </div>
          )}

          <p className="text-lg text-slate-700 leading-8 mt-8">
            {video.description}
          </p>

          <Link
            href={video.youtubeUrl}
            target="_blank"
            className="inline-flex items-center gap-2 mt-10 bg-red-600 hover:bg-red-700 text-white px-6 py-4 rounded-xl font-semibold"
          >
            Watch on YouTube
            <ExternalLink size={18} />
          </Link>

        </div>

        {relatedVideos.length > 0 && (
          <div className="mt-20">

            <h2 className="text-4xl font-bold mb-10">
              Related Videos
            </h2>

            <div className="grid md:grid-cols-3 gap-8">

              {relatedVideos.map((item: any) => (
                <Link
                  key={item._id}
                  href={`/videos/${item._id}`}
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
                >
                  <h3 className="text-xl font-bold">
                    {item.title}
                  </h3>

                  <p className="text-slate-500 mt-4 line-clamp-3">
                    {item.description}
                  </p>
                </Link>
              ))}

            </div>

          </div>
        )}

      </section>
    </main>
  );
}