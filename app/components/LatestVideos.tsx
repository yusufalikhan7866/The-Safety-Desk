import Link from "next/link";
import Image from "next/image";
import { client } from "@/sanity/lib/client";
import { VIDEOS_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import { PlayCircle } from "lucide-react";

export default async function LatestVideos() {
  const videos = await client.fetch(VIDEOS_QUERY);

  const featuredVideos = videos
    .filter((video: any) => video.featured)
    .slice(0, 3);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center mb-12">

          <div>
            <p className="text-yellow-500 font-semibold uppercase">
              YouTube Channel
            </p>

            <h2 className="text-4xl font-bold mt-2">
              Latest Videos
            </h2>
          </div>

          <Link
            href="https://www.youtube.com/@thesafetydeskofficial"
            target="_blank"
            className="text-yellow-600 font-semibold"
          >
            Visit Channel →
          </Link>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {featuredVideos.map((video: any) => (

            <a
              key={video._id}
              href={video.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition"
            >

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

                <div className="absolute inset-0 flex items-center justify-center bg-black/20">

                  <PlayCircle
                    size={70}
                    className="text-white"
                  />

                </div>

              </div>

              <div className="p-6">

                <h3 className="text-2xl font-bold">
                  {video.title}
                </h3>

                <p className="text-slate-600 mt-4 line-clamp-3">
                  {video.description}
                </p>

              </div>

            </a>

          ))}

        </div>

      </div>
    </section>
  );
}