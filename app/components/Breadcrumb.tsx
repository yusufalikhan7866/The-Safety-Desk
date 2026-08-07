"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumb({
  title,
}: {
  title: string;
}) {
  return (
    <div className="flex items-center gap-2 text-sm text-slate-500 mb-8">
      <Link href="/">Home</Link>

      <ChevronRight size={14} />

      <Link href="/blogs">Blogs</Link>

      <ChevronRight size={14} />

      <span>{title}</span>
    </div>
  );
}