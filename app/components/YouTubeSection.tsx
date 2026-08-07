import Link from "next/link";

const videos = [
  {
    id: "LATEST_VIDEO_ID_1",
    title: "Latest HSE Video",
  },
  {
    id: "LATEST_VIDEO_ID_2",
    title: "Incident Investigation",
  },
  {
    id: "LATEST_VIDEO_ID_3",
    title: "Safety Awareness",
  },
];

export default function YouTubeSection() {
  return (
    <section className="py-20 bg-slate-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-bold">
            Latest Videos
          </h2>

          <Link
            href="https://www.youtube.com/@thesafetydeskofficial"
            target="_blank"
            className="text-yellow-600 font-semibold"
          >
            View Channel →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {videos.map((video) => (

            <a
              key={video.id}
              href={`https://youtu.be/${video.id}`}
              target="_blank"
              className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition"
            >

              <img
                src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                alt={video.title}
                className="w-full"
              />

              <div className="p-6">

                <h3 className="font-bold text-xl group-hover:text-yellow-600">
                  {video.title}
                </h3>

                <p className="mt-4 text-yellow-600 font-semibold">
                  Watch on YouTube →
                </p>

              </div>

            </a>

          ))}

        </div>

      </div>
    </section>
  );
}