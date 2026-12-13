import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <span className="text-white font-bold text-lg">BTU</span>
          <p className="text-xs text-slate-500 mt-1">
            © {new Date().getFullYear()} ყველა უფლება დაცულია.
          </p>
        </div>

        <nav className="flex items-center gap-6 text-sm">
          <Link to="/home" className="hover:text-white transition-colors">
            მთავარი
          </Link>
          <Link to="/about" className="hover:text-white transition-colors">
            ჩვენ შესახებ
          </Link>
          <Link to="/contact" className="hover:text-white transition-colors">
            კონტაქტი
          </Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;