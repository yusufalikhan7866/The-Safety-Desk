"use client";

import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Blogs", href: "/blogs" },
    { name: "Videos", href: "/videos" },
    { name: "Resources", href: "/resources" },
    { name: "Environment", href: "/environment" },
    { name: "Incidents", href: "/incidents" },
    { name: "Contact", href: "/contact" },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const term = query.trim();
    if (!term) return;
    router.push(`/search?q=${encodeURIComponent(term)}`);
    setQuery("");
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-950 shadow-md">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-4 px-4 py-3 lg:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <img
            src="/images/logo.png"
            alt="The Safety Desk"
            className="h-12 w-12 rounded-full object-cover"
          />
          <div className="leading-tight">
            <h1 className="whitespace-nowrap text-xl font-bold text-white lg:text-2xl">
              The Safety Desk
            </h1>
            <p className="mt-1 whitespace-nowrap text-xs text-slate-400">
              Safety Starts With Knowledge
            </p>
          </div>
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-4 xl:flex">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="whitespace-nowrap text-sm font-medium text-slate-300 transition hover:text-yellow-400"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <form onSubmit={handleSearch} className="flex h-9">
            <input
              type="search"
              aria-label="Search"
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-9 w-28 rounded-l-md border border-slate-200 bg-white px-2.5 text-xs text-black outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400"
            />
            <button
              type="submit"
              aria-label="Search"
              className="flex h-9 w-9 items-center justify-center rounded-r-md bg-yellow-400 text-black transition hover:bg-yellow-500"
            >
              <Search size={16} />
            </button>
          </form>

          <a
            href="https://youtube.com/@thesafetydeskofficial"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap rounded-lg bg-yellow-400 px-4 py-2 text-sm font-semibold text-black transition hover:bg-yellow-500"
          >
            Subscribe
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
          className="ml-auto text-white transition hover:text-yellow-400 xl:hidden"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-800 bg-slate-900 px-5 pb-6 xl:hidden">
          <form onSubmit={handleSearch} className="flex pt-4">
            <input
              type="search"
              aria-label="Search"
              placeholder="Search articles..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-10 flex-1 rounded-l-lg bg-white px-4 text-sm text-black outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="flex h-10 w-10 items-center justify-center rounded-r-lg bg-yellow-400 text-black"
            >
              <Search size={18} />
            </button>
          </form>

          <nav className="mt-3 flex flex-col">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-slate-800 py-3 font-medium text-slate-300 transition hover:text-yellow-400"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <a
            href="https://youtube.com/@thesafetydeskofficial"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 block rounded-lg bg-yellow-400 py-3 text-center font-semibold text-black"
          >
            Subscribe on YouTube
          </a>
        </div>
      )}
    </header>
  );
}
