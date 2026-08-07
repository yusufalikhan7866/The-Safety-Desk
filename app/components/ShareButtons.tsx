"use client";

import {
  FaLinkedin,
  FaFacebook,
  FaTwitter,
  FaWhatsapp,
} from "react-icons/fa";
import { Link2 } from "lucide-react";

interface Props {
  title: string;
}

export default function ShareButtons({ title }: Props) {
  const url =
    typeof window !== "undefined"
      ? window.location.href
      : "";

  const copyLink = async () => {
    await navigator.clipboard.writeText(url);
    alert("Link copied!");
  };

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-4 z-50">
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
          url
        )}`}
        target="_blank"
        className="bg-blue-700 text-white p-3 rounded-full hover:scale-110 transition"
      >
        <FaLinkedin />
      </a>

      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          url
        )}`}
        target="_blank"
        className="bg-blue-600 text-white p-3 rounded-full hover:scale-110 transition"
      >
        <FaFacebook />
      </a>

      <a
        href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
          url
        )}&text=${encodeURIComponent(title)}`}
        target="_blank"
        className="bg-sky-500 text-white p-3 rounded-full hover:scale-110 transition"
      >
        <FaTwitter />
      </a>

      <a
        href={`https://wa.me/?text=${encodeURIComponent(
          title + " " + url
        )}`}
        target="_blank"
        className="bg-green-500 text-white p-3 rounded-full hover:scale-110 transition"
      >
        <FaWhatsapp />
      </a>

      <button
        onClick={copyLink}
        className="bg-slate-800 text-white p-3 rounded-full hover:scale-110 transition"
      >
        <Link2 size={18} />
      </button>
    </div>
  );
}