"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Leaf,
  AlertTriangle,
} from "lucide-react";

const categories = [
  {
    title: "Workplace Safety",
    description:
      "Safety procedures, PPE, risk assessments and best practices.",
    icon: ShieldCheck,
    color: "text-blue-600",
    link: "/resources",
  },
  {
    title: "Environmental Safety",
    description:
      "Environmental protection, waste management and sustainability.",
    icon: Leaf,
    color: "text-green-600",
    link: "/environment",
  },
  {
    title: "Incident Learning",
    description:
      "Real incidents, investigations and lessons learned.",
    icon: AlertTriangle,
    color: "text-red-600",
    link: "/incidents",
  },
];

export default function FeaturedCategories() {
  return (
    <section className="py-24 bg-slate-50">

      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            Explore Safety Topics
          </h2>

          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Learn through practical workplace guidance, environmental awareness,
            and real-life incident case studies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">

          {categories.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="bg-white rounded-2xl shadow-lg p-8"
              >
                <Icon className={`w-14 h-14 ${item.color}`} />

                <h3 className="text-2xl font-bold mt-6 text-slate-900">
                  {item.title}
                </h3>

                <p className="text-slate-600 mt-4">
                  {item.description}
                </p>

                <Link
                  href={item.link}
                  className="inline-block mt-6 bg-yellow-400 px-5 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition"
                >
                  Learn More
                </Link>
              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}