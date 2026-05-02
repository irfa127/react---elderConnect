
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../components/Toast";
import { fetchManagerCommunities, saveCommunity } from "../../services/api";

const facilityOptions = ["24/7 Care", "Dining", "AC Rooms", "Wi-Fi", "Garden", "Medical Staff", "Recreation"];

export default function OahPortal() {
  const { user } = useAuth();
  const showToast = useToast();
  const [commId, setCommId] = useState("");
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ 
    name: "", 
    location: "", 
    desc: "", 
    price: "", 
    phone: "", 
    totalBeds: "", 
    regId: "", 
    imgUrl: "", 
    label: "Personalized Care", 
    facilities: [] 
  });

  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const comms = await fetchManagerCommunities(user.id);
        if (comms?.length > 0) {
          const c = comms[0];
          setCommId(c.id);
          setForm({ 
            name: c.name, 
            location: c.location, 
            desc: c.description || "", 
            price: c.pricing || c.price_range || c.price || "", 
            phone: c.phone || "", 
            totalBeds: c.total_beds || "", 
            regId: c.registration_id || "", 
            imgUrl: c.image_url || "", 
            label: c.specialty_label || "Personalized Care", 
            facilities: (c.facilities || "").split(",").filter(Boolean) 
          });
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  const toggleFacility = (f) => {
    setForm((prev) => ({ 
      ...prev, 
      facilities: prev.facilities.includes(f) 
        ? prev.facilities.filter((x) => x !== f) 
        : [...prev.facilities, f] 
    }));
  };

  const handleSave = async () => {
    const data = { 
      manager_id: user.id, 
      name: form.name, 
      location: form.location, 
      description: form.desc, 
      pricing: form.price, 
      price_range: form.price, 
      price: form.price, 
      phone: form.phone, 
      image_url: form.imgUrl, 
      specialty_label: form.label, 
      total_beds: parseInt(form.totalBeds) || 0, 
      registration_id: form.regId, 
      facilities: form.facilities.join(",") 
    };
    const { response } = await saveCommunity(commId, data);
    if (response.ok) { 
      showToast("Community profile updated successfully!"); 
    } else { 
      showToast("Failed to save changes.", "error"); 
    }
  };

  return (
    <div className="space-y-8 pb-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Manage Care Home</h1>
          <p className="text-slate-500 font-medium mt-1">Configure your facility's public profile and service offerings.</p>
        </div>
        <button 
          className="btn-primary-gradient px-10 py-4 shadow-emerald-100" 
          onClick={handleSave}
        >
          <i className="fas fa-save mr-2" /> Save Changes
        </button>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-slate-400 font-bold">Loading facility data...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Configuration Form */}
          <div className="card-premium space-y-6">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-3 mb-4">
              <i className="fas fa-edit text-emerald-500" />
              Facility Details
            </h3>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Community Name</label>
              <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.name} onChange={upd("name")} placeholder="e.g. Harmony Gardens" />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Location</label>
              <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.location} onChange={upd("location")} placeholder="City, State" />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Description</label>
              <textarea className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium text-slate-700 resize-none" rows="4" value={form.desc} onChange={upd("desc")} placeholder="Tell us about the care and environment..." />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Pricing (Monthly)</label>
                <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.price} onChange={upd("price")} placeholder="₹15,000" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Contact Phone</label>
                <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.phone} onChange={upd("phone")} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Total Capacity (Beds)</label>
                <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" type="number" value={form.totalBeds} onChange={upd("totalBeds")} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Registration ID</label>
                <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.regId} onChange={upd("regId")} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Cover Image URL</label>
              <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.imgUrl} onChange={upd("imgUrl")} placeholder="https://..." />
            </div>

            <div className="space-y-4 pt-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Available Facilities</label>
              <div className="flex flex-wrap gap-3">
                {facilityOptions.map((f) => (
                  <button 
                    key={f}
                    type="button"
                    onClick={() => toggleFacility(f)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                      form.facilities.includes(f) 
                        ? "bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-100" 
                        : "bg-white text-slate-500 border-slate-100 hover:border-emerald-200"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Preview Card */}
          <div className="sticky top-10 space-y-6">
            <div className="flex items-center gap-3 px-6 py-3 bg-white/50 backdrop-blur-sm rounded-2xl border border-white w-fit">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Live Preview</span>
            </div>

            <div className="card-premium group">
              <div className="relative h-72 -mx-6 -mt-6 mb-6 overflow-hidden rounded-t-2xl">
                <img 
                  src={form.imgUrl || "https://images.unsplash.com/photo-1549439602-43ebca23d7af?w=800"} 
                  className="w-full h-full object-cover" 
                  alt="Preview" 
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg">
                    {form.label}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-2xl font-black text-slate-900">{form.name || "Community Name"}</h3>
                  <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl text-sm font-black">
                    {form.price ? `${form.price} per month` : "Contact Us"}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-slate-500 font-bold text-sm">
                  <i className="fas fa-location-dot text-emerald-500" />
                  {form.location || "City, State"}
                </div>

                <p className="text-slate-500 font-medium line-clamp-3">
                  {form.desc || "A detailed description of your facility will appear here once entered..."}
                </p>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-50">
                  {form.facilities.map((f) => (
                    <span key={f} className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 text-slate-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                      <i className="fas fa-check-circle text-emerald-500" /> {f}
                    </span>
                  ))}
                  {form.facilities.length === 0 && <span className="text-xs italic text-slate-400 font-medium">No facilities selected yet</span>}
                </div>
              </div>
            </div>
            
            <div className="bg-emerald-50 p-6 rounded-[2rem] border border-emerald-100 flex gap-4">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-emerald-500 shadow-sm shrink-0">
                <i className="fas fa-lightbulb" />
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-900 mb-1">Optimization Tip</h4>
                <p className="text-xs text-emerald-700 font-medium leading-relaxed">
                  High-quality images and a detailed description increase your inquiry rate by up to 40%.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
