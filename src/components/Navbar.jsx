
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-slate-200">
      <div className="container-custom flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold text-emerald-600 transition-transform hover:scale-105">
          <div className="bg-emerald-100 p-2 rounded-lg">
            <i className="fas fa-heart-pulse text-emerald-600"></i>
          </div>
          <span>Elder<span className="text-slate-900">Connect</span></span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          {["Home", "About", "Services", "Care Tips", "Contact"].map((item) => (
            <Link 
              key={item} 
              to={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "-")}`}
              className="text-slate-600 font-semibold hover:text-emerald-600 transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/login" className="hidden sm:block text-slate-700 font-bold hover:text-emerald-600 transition-colors">
            Login
          </Link>
          <Link to="/signup" className="btn-primary-gradient px-8 py-2.5">
            Join Now
          </Link>
        </div>
      </div>
    </header>
  );
}
