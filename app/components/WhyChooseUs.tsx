export default function WhyChooseUs() {
  return (
    <section className="py-20">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Why The Safety Desk?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold mb-4">
              Expert Content
            </h3>

            <p>
              Practical HSE guidance based on real-world workplace safety.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold mb-4">
              Free Resources
            </h3>

            <p>
              Download templates, checklists and professional HSE forms.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold mb-4">
              Latest Incidents
            </h3>

            <p>
              Learn from real incidents to improve workplace safety.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}