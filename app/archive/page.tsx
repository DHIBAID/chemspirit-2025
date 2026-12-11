import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import Link from "next/link";

export default function ArchivePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      <section className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-center mb-6">
          ChemSpirit Archive
        </h1>

        <p className="text-center text-gray-600 mb-12">
          Explore previous ChemSpirit conferences and events.
        </p>

        <div className="border rounded-xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-3">
            ChemSpirit – Invited Speakers 2025
          </h2>

          <p className="text-gray-600 mb-5">
            Explore invited speakers, faculty abstracts and student abstracts.
          </p>

          <Link
            href="/archive/speakers-2025"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Explore Speakers →
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}