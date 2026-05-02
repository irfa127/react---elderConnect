
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const patientLinks = [
  { to: "/patient/dashboard", icon: "fas fa-home", label: "Dashboard" },
  { to: "/patient/appointments", icon: "fas fa-calendar-check", label: "Appointments" },
  { to: "/patient/senior-living", icon: "fas fa-hotel", label: "Senior Living" },
  { to: "/patient/vitals", icon: "fas fa-chart-line", label: "Health Vitals" },
  { to: "/patient/profile", icon: "fas fa-user-circle", label: "My Profile" },
];

const nurseLinks = [
  { to: "/nurse/dashboard", icon: "fas fa-columns", label: "Overview" },
  { to: "/nurse/portal", icon: "fas fa-calendar-check", label: "Appointments" },
  { to: "/nurse/profile", icon: "fas fa-user-md", label: "My Profile" },
];

const oahLinks = [
  { to: "/oah/dashboard", icon: "fas fa-columns", label: "Overview" },
  { to: "/oah/portal", icon: "fas fa-hotel", label: "Manage Home" },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  let links = patientLinks;
  if (user?.role === "nurse") links = nurseLinks;
  else if (user?.role === "oah_manager") links = oahLinks;

  const handleLogout = (e) => {
    e.preventDefault();
    if (window.confirm("Are you sure you want to logout?")) {
      logout();
      window.location.href = "/";
    }
  };

  return (
    <aside className="h-full bg-white border-r border-slate-200 flex flex-col p-6 shadow-sm overflow-y-auto">
      <Link to="/" className="flex items-center gap-2 text-2xl font-black text-emerald-600 mb-10 pl-2">
        <i className="fas fa-heart-pulse"></i>
        <span>Elder<span className="text-slate-900">Connect</span></span>
      </Link>
      
      <div className="flex-1 space-y-2">
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 ml-2">Main Menu</div>
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold transition-all group ${
                isActive 
                ? "bg-emerald-500 text-white shadow-lg shadow-emerald-200" 
                : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-600"
              }`}
            >
              <i className={`${link.icon} text-lg ${isActive ? "text-white" : "text-slate-400 group-hover:text-emerald-500"}`}></i>
              <span>{link.label}</span>
              {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white animate-pulse"></div>}
            </Link>
          );
        })}
      </div>

      <div className="mt-auto pt-10">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all group"
        >
          <i className="fas fa-sign-out-alt text-lg group-hover:rotate-12 transition-transform"></i>
          <span>Logout</span>
        </button>
        
        {user && (
          <div className="mt-6 p-4 rounded-3xl bg-slate-50 border border-slate-100 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
              {user.username?.[0].toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <div className="text-xs font-black text-slate-900 truncate">{user.full_name || user.username}</div>
              <div className="text-[10px] text-slate-400 font-bold uppercase truncate">{user.role.replace("_", " ")}</div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
