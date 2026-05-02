
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-16">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-2xl font-bold text-white mb-6 block">
              Elder<span className="text-emerald-500">Connect</span>
            </Link>
            <p className="leading-relaxed">
              Connecting seniors with dignity, health, and community. Your
              trusted partner in elderly healthcare solutions since 2026.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {["Home", "About Us", "Services", "Care Tips"].map((link) => (
                <li key={link}>
                  <Link to={link === "Home" ? "/" : `/${link.toLowerCase().replace(" ", "-")}`} className="hover:text-emerald-400 transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Support</h4>
            <ul className="space-y-4">
              <li><Link to="/contact" className="hover:text-emerald-400 transition-colors">Contact Us</Link></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3"><i className="fas fa-phone text-emerald-500"></i> +1 (555) 123-4567</li>
              <li className="flex items-center gap-3"><i className="fas fa-envelope text-emerald-500"></i> support@elderconnect.com</li>
              <li className="flex items-center gap-3"><i className="fas fa-location-dot text-emerald-500"></i> 123 Health Ave, Medical City</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-16 pt-8 text-center text-sm">
          &copy; {new Date().getFullYear()} ElderConnect. All rights reserved. Built for compassionate care.
        </div>
      </div>
    </footer>
  );
}
