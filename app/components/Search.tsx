"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchBar() {
  const [query, setQuery] = useState("");

  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    if (!query.trim()) return;

    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex w-full max-w-xl"
    >
      <input
        type="text"
        placeholder="Search articles, incidents, resources..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 border border-slate-300 rounded-l-lg px-5 py-3 outline-none focus:ring-2 focus:ring-yellow-400"
      />

      <button
        type="submit"
        className="bg-yellow-400 hover:bg-yellow-500 px-5 rounded-r-lg"
      >
        <Search size={20} />
      </button>
    </form>
  );
}