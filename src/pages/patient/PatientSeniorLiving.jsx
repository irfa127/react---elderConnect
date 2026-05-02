
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchCommunities } from "../../services/api";

export default function PatientSeniorLiving() {
  const [communities, setCommunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        setCommunities(await fetchCommunities());
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="space-y-8 pb-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Senior Living Communities</h1>
          <p className="text-slate-500 font-medium mt-1">Find the perfect home for your loved ones with specialized care.</p>
        </div>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-slate-400 font-bold">Loading communities...</p>
        </div>
      ) : communities.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] p-20 border-2 border-dashed border-slate-100 text-center">
          <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-200">
            <i className="fas fa-house-chimney-window text-4xl" />
          </div>
          <h3 className="text-xl font-bold text-slate-400">No communities found in your area.</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {communities.map((comm) => {
            const facilities = (comm.facilities || "24/7 Care,Dining").split(",");
            const iconMap = { Dining: "fa-utensils", Care: "fa-heartbeat", AC: "fa-snowflake", "Wi-Fi": "fa-wifi", Garden: "fa-leaf" };
            
            return (
              <div className="card-premium group" key={comm.id}>
                <div className="relative h-64 -mx-6 -mt-6 mb-6 overflow-hidden rounded-t-2xl">
                  <img 
                    src={comm.image_url || "https://images.unsplash.com/photo-1549439602-43ebca23d7af?w=800&auto=format&fit=crop&q=60"} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    alt={comm.name} 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {comm.is_featured && (
                      <span className="bg-amber-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg">
                        <i className="fas fa-star mr-1" /> Featured
                      </span>
                    )}
                    {comm.specialty_label && (
                      <span className="bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg">
                        {comm.specialty_label}
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-black text-slate-900 group-hover:text-emerald-600 transition-colors">{comm.name}</h3>
                    <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl text-sm font-black shadow-sm">
                      {comm.pricing || comm.price_range || comm.price ? `${comm.pricing || comm.price_range || comm.price}` : "Contact Us"}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-slate-500 font-bold text-sm">
                    <i className="fas fa-location-dot text-emerald-500" />
                    {comm.location}
                  </div>

                  <p className="text-slate-500 font-medium line-clamp-2 leading-relaxed">
                    {comm.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50 text-xs font-bold text-slate-400 uppercase tracking-tight">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-emerald-500">
                        <i className="fas fa-bed" />
                      </div>
                      <span>{comm.total_beds || 0} Beds Available</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-emerald-500">
                        <i className="fas fa-id-card" />
                      </div>
                      <span className="truncate">Reg: {comm.registration_id || "N/A"}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {facilities.map((f) => {
                      const icon = Object.entries(iconMap).find(([k]) => f.includes(k))?.[1] || "fa-check-circle";
                      return (
                        <span key={f} className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 text-slate-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                          <i className={`fas ${icon} text-emerald-500`} /> {f.trim()}
                        </span>
                      );
                    })}
                  </div>

                  <button 
                    className="btn-primary-gradient w-full py-4 mt-2" 
                    onClick={() => navigate(`/patient/senior-living/${comm.id}`)}
                  >
                    View Community Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
