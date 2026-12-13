import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header />
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-800">
          <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-2xl font-bold uppercase">
            {user?.name?.[0] || "U"}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{user?.name || "მომხმარებელი"}</h1>
            <p className="text-slate-400 text-sm">{user?.email}</p>
          </div>
        </div>

        <div className="space-y-4 text-sm">
          <div className="flex justify-between p-4 bg-slate-800/50 rounded-xl">
            <span className="text-slate-400">მომხმარებლის ID:</span>
            <span className="font-mono text-indigo-400">#{user?.id}</span>
          </div>
          <div className="flex justify-between p-4 bg-slate-800/50 rounded-xl">
            <span className="text-slate-400">სახელი:</span>
            <span>{user?.name}</span>
          </div>
          <div className="flex justify-between p-4 bg-slate-800/50 rounded-xl">
            <span className="text-slate-400">ელ-ფოსტა:</span>
            <span>{user?.email}</span>
          </div>
        </div>

        <div className="mt-8 flex gap-4">
          <button
            onClick={() => navigate("/home")}
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium transition-colors cursor-pointer"
          >
            ← მთავარზე დაბრუნება
          </button>
          <button
            onClick={handleLogout}
            className="px-5 py-2.5 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30 rounded-lg text-sm font-medium transition-colors cursor-pointer ml-auto"
          >
            გასვლა
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default ProfilePage;