"use client";

import { Search } from "lucide-react";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function IncidentSearch({
  value,
  onChange,
}: Props) {
  return (
    <div className="relative w-full max-w-lg">
      <Search
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        size={18}
      />

      <input
        type="text"
        placeholder="Search incidents..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full
          rounded-xl
          border
          border-slate-300
          bg-white
          py-3
          pl-12
          pr-4
          shadow-sm
          outline-none
          focus:ring-2
          focus:ring-yellow-400
        "
      />
    </div>
  );
}