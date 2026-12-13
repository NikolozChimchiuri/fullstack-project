import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

function HomePage() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (!savedUser) {
      // თუ დარეგისტრირებული არ არის, უკან აბრუნებს საწყის გვერდზე
      navigate("/");
    } else {
      setUser(JSON.parse(savedUser));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* თქვენი აწყობილი ჰეადერი */}
      <Header />

      {/* ვებსაიტის მთავარი კონტენტი */}
      <main className="max-w-5xl mx-auto px-6 py-16">
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-indigo-400 text-sm font-medium">
                მოგესალმებით პლატფორმაზე
              </span>
              <h1 className="text-3xl md:text-4xl font-bold mt-1">
                გამარჯობა, {user.name}! 👋
              </h1>
              <p className="text-slate-400 mt-2">
                თქვენ წარმატებით გაიარეთ რეგისტრაცია ({user.email})
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="self-start px-5 py-2.5 bg-slate-800 hover:bg-red-600/20 hover:text-red-400 border border-slate-700 rounded-lg text-sm font-medium transition-colors cursor-pointer"
            >
              გასვლა (Logout)
            </button>
          </div>

          {/* აქ შეგიძლიათ დაამატოთ თქვენი საიტის სექციები / ქარდები */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 pt-8 border-t border-slate-800">
            <div className="p-5 bg-slate-800/50 rounded-xl border border-slate-700/50">
            <h3 className="font-semibold text-lg mb-2">პროფილი</h3>
              <p className="text-slate-400 text-sm">
                მართეთ თქვენი პირადი მონაცემები და პარამეტრები.
              </p>
            </div>
            <div className="p-5 bg-slate-800/50 rounded-xl border border-slate-700/50">
              <h3 className="font-semibold text-lg mb-2">სერვისები</h3>
              <p className="text-slate-400 text-sm">
                აღმოაჩინეთ პლატფორმის ყველა შესაძლებლობა.
              </p>
            </div>
            <div className="p-5 bg-slate-800/50 rounded-xl border border-slate-700/50">
              <h3 className="font-semibold text-lg mb-2">კონტაქტი</h3>
              <p className="text-slate-400 text-sm">
                დაგვიკავშირდით ნებისმიერი კითხვის შემთხვევაში.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default HomePage;