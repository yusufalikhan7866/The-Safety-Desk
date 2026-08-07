import Nav from "./components/Nav";
import Hero from "./components/Hero";
import LatestIncidents from "./components/LatestIncidents";
import FeaturedBlogs from "./components/FeaturedBlogs";
import Resources from "./components/Resources";
import LatestVideos from "./components/LatestVideos";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50">

      {/* Navigation */}
      <Nav />

      {/* Hero */}
      <Hero />

      {/* Latest Incident Reports */}
      <section className="bg-slate-50">
        <LatestIncidents />
      </section>

      {/* Featured HSE Articles */}
      <section className="bg-white">
        <FeaturedBlogs />
      </section>

      {/* HSE Resources */}
      <section className="bg-slate-50">
        <Resources />
      </section>

      {/* Latest Videos */}
      <section className="bg-white">
        <LatestVideos />
      </section>

      {/* Newsletter */}
      <section className="bg-slate-50">
        <Newsletter />
      </section>

      {/* Footer */}
      <Footer />

    </main>
  );
}