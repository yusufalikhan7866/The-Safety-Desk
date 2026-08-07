import {
  Mail,
  MessageSquare,
  ShieldCheck,
  Play,
} from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">

          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-yellow-400">
            Get In Touch
          </p>

          <h1 className="mt-4 text-5xl font-extrabold md:text-6xl">
            Contact The Safety Desk
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Have a question, suggestion, safety topic or collaboration idea?
            Send us a message and we will be happy to hear from you.
          </p>

        </div>
      </section>


      {/* Contact Section */}
      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-10 lg:grid-cols-5">

          {/* Information */}
          <div className="lg:col-span-2">

            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow-500">
              Let's Connect
            </p>

            <h2 className="mt-3 text-3xl font-bold text-slate-900">
              We Would Love to Hear From You
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              The Safety Desk is focused on sharing practical health, safety
              and environmental knowledge. If you have a question or would
              like to suggest a topic, please get in touch.
            </p>


            <div className="mt-8 space-y-5">

              <div className="flex gap-4 rounded-xl bg-white p-5 shadow-sm">

                <div className="rounded-lg bg-yellow-400 p-3">
                  <Mail size={22} className="text-slate-950" />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Email
                  </h3>

                  <p className="mt-1 text-sm text-slate-600">
                    Contact us through the form.
                  </p>
                </div>

              </div>


              <div className="flex gap-4 rounded-xl bg-white p-5 shadow-sm">

                <div className="rounded-lg bg-yellow-400 p-3">
                  <MessageSquare size={22} className="text-slate-950" />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Questions &amp; Suggestions
                  </h3>

                  <p className="mt-1 text-sm text-slate-600">
                    Suggest safety topics you would like us to cover.
                  </p>
                </div>

              </div>


              <div className="flex gap-4 rounded-xl bg-white p-5 shadow-sm">

                <div className="rounded-lg bg-yellow-400 p-3">
                  <Play size={22} className="text-slate-950" />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    YouTube
                  </h3>

                  <a
                    href="https://youtube.com/@thesafetydeskofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm font-semibold text-red-600 hover:text-red-700"
                  >
                    Visit The Safety Desk
                  </a>
                </div>

              </div>

            </div>

          </div>


          {/* Form */}
          <div className="lg:col-span-3">

            <div className="rounded-2xl bg-white p-8 shadow-lg md:p-10">

              <div className="mb-8 flex items-center gap-3">

                <div className="rounded-lg bg-yellow-400 p-3">
                  <ShieldCheck size={24} className="text-slate-950" />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Send a Message
                  </h2>

                  <p className="text-sm text-slate-500">
                    We appreciate your feedback.
                  </p>
                </div>

              </div>


              <form
                action="https://formsubmit.co/"
                method="POST"
                className="space-y-6"
              >

                <input
                  type="hidden"
                  name="_subject"
                  value="New message from The Safety Desk website"
                />

                <input
                  type="hidden"
                  name="_captcha"
                  value="false"
                />


                <div>

                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Your Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
                  />

                </div>


                <div>

                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
                  />

                </div>


                <div>

                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Subject
                  </label>

                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="What would you like to discuss?"
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
                  />

                </div>


                <div>

                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    placeholder="Write your message here..."
                    className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200"
                  />

                </div>


                <button
                  type="submit"
                  className="w-full rounded-lg bg-yellow-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-yellow-300"
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}