"use client";

import { useEffect, useState } from "react";

interface Props {
  headings: {
    id: string;
    text: string;
  }[];
}

export default function TableOfContents({ headings }: Props) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      let current = "";

      headings.forEach((heading) => {
        const element = document.getElementById(heading.id);

        if (element) {
          const top = element.offsetTop;

          if (window.scrollY >= top - 150) {
            current = heading.id;
          }
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, [headings]);

  return (
    <aside className="sticky top-28 bg-white rounded-xl shadow-lg p-6">
      <h3 className="font-bold text-xl mb-5">
        Table of Contents
      </h3>

      <ul className="space-y-3">

        {headings.map((heading) => (

          <li key={heading.id}>

            <a
              href={`#${heading.id}`}
              className={`block transition ${
                active === heading.id
                  ? "text-yellow-500 font-bold"
                  : "text-slate-600 hover:text-yellow-500"
              }`}
            >
              {heading.text}
            </a>

          </li>

        ))}

      </ul>

    </aside>
  );
}