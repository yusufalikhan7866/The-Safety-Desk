"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">

      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-3xl font-bold text-yellow-400">
            The Safety Desk
          </h2>

          <p className="mt-5 leading-7">
            A professional HSE platform dedicated to workplace safety,
            environmental awareness, incident learning, and practical safety
            knowledge.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-xl font-semibold mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/blogs">Blogs</Link></li>
            <li><Link href="/videos">Videos</Link></li>
            <li><Link href="/resources">Resources</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-white text-xl font-semibold mb-5">
            Categories
          </h3>

          <ul className="space-y-3">
            <li>Workplace Safety</li>
            <li>Environmental Safety</li>
            <li>Incident Learning</li>
            <li>Risk Assessment</li>
            <li>Emergency Response</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white text-xl font-semibold mb-5">
            Contact
          </h3>

          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <Mail size={18} />
              <span>info@thesafetydesk.com</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18} />
              <span>+91 XXXXX XXXXX</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={18} />
              <span>India</span>
            </div>

            <a
              href="https://youtube.com/@thesafetydeskofficial"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
            >
              <span className="font-semibold">▶</span>
              Visit YouTube
            </a>

          </div>
        </div>

      </div>

      <div className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} The Safety Desk. All Rights Reserved.
      </div>

    </footer>
  );
}