import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-8 py-4 flex items-center justify-between">
      {/* ლოგო */}
      <Link to="/home" className="text-xl font-bold text-indigo-500">
        31
      </Link>

      {/* შუა ნავიგაცია */}
      <nav className="flex items-center gap-8 text-sm font-medium text-slate-300">
        <Link to="/home" className="hover:text-white transition-colors">
          Home
        </Link>
        <Link to="/about" className="hover:text-white transition-colors">
          About
        </Link>
        <Link to="/contact" className="hover:text-white transition-colors">
          Contact
        </Link>
        <Link to="/profile" className="hover:text-white transition-colors">
          Profile
        </Link>
      </nav>

      {/* მარჯვენა ღილაკები */}
      <div className="flex items-center gap-4 text-sm font-medium">
        <Link to="/" className="text-slate-300 hover:text-white transition-colors">
          Login
        </Link>
        <Link
          to="/"
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
        >
          Register
        </Link>
      </div>
    </header>
  );
}

export default Header;