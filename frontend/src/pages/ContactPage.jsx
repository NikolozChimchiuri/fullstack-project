import Header from "../components/Header";
import Footer from "../components/Footer";

function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      <main className="max-w-5xl mx-auto px-6 py-16">
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-8">
          <h1 className="text-3xl font-bold mb-4">კონტაქტი (Contact)</h1>
          <p className="text-slate-400 mb-6">
            დაგვიკავშირდით ნებისმიერი კითხვის შემთხვევაში.
          </p>
          <div className="space-y-2 text-sm text-slate-300">
            <p>ელ-ფოსტა: info@example.com</p>
            <p>მისამართი: თბილისი, საქართველო</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default ContactPage;