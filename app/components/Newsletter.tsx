"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="py-24 bg-yellow-400">

      <div className="max-w-4xl mx-auto px-6 text-center">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >

          <Mail
            className="mx-auto text-slate-900 mb-6"
            size={70}
          />

          <h2 className="text-5xl font-bold text-slate-900">
            Stay Updated
          </h2>

          <p className="mt-6 text-xl text-slate-800">
            Get the latest workplace safety articles, incident analyses,
            environmental updates, and HSE resources delivered directly to
            your inbox.
          </p>

        </motion.div>


        <motion.form
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{
            delay: 0.4,
            duration: 0.8,
          }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col md:flex-row gap-4 justify-center"
        >

          <input
            type="email"
            placeholder="Enter your email address"
            className="
              w-full
              md:w-[450px]
              rounded-xl
              px-6
              py-4
              text-slate-900
              bg-white
              outline-none
              shadow-lg
            "
          />

          <button
            className="
              bg-slate-900
              text-white
              px-8
              py-4
              rounded-xl
              font-semibold
              hover:bg-slate-800
              transition
            "
          >
            Subscribe
          </button>

        </motion.form>

      </div>

    </section>
  );
}