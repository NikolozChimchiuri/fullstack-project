import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const [userData] = await Promise.all([
        registerUser({ name, email, password }),
        new Promise((resolve) => setTimeout(resolve, 1200)),
      ]);

      localStorage.setItem("user", JSON.stringify(userData));
      navigate("/home");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md p-8 bg-slate-900 rounded-2xl border border-slate-800 shadow-xl">
        <h2 className="text-2xl font-bold text-center mb-2">შექმენი ანგარიში</h2>
        <p className="text-slate-400 text-sm text-center mb-6">
          დარეგისტრირდით პლატფორმაზე შესასვლელად
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="სახელი და გვარი"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
            required
            className="p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-indigo-500 disabled:opacity-50 transition-colors"
          />
          <input
            type="email"
            placeholder="ელ-ფოსტა"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            required
            className="p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-indigo-500 disabled:opacity-50 transition-colors"
          />
          <input
            type="password"
            placeholder="პაროლი"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            required
            className="p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:border-indigo-500 disabled:opacity-50 transition-colors"
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-2 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/70 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                <span>Loading...</span>
              </>
            ) : (
              "რეგისტრაცია"
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          უკვე გაქვთ ანგარიში?{" "}
          <Link to="/login" className="text-indigo-400 hover:underline">
            შესვლა
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;