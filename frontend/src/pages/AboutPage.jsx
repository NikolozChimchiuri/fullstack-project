import Footer from "../components/Footer";
import Header from "../components/Header";

function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      <main className="max-w-5xl mx-auto px-6 py-16">
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-8">
          <h1 className="text-3xl font-bold mb-4">ჩვენ შესახებ (About)</h1>
          <p className="text-slate-400 leading-relaxed">
            ეს არის ჩვენი FullStack პროექტის შესახებ გვერდი, აწყობილი React, Tailwind CSS და Python FastAPI ტექნოლოგიებით.
          </p>
        </div>
      </main>
      <Footer />
    </div>
    
  );
}

export default AboutPage;