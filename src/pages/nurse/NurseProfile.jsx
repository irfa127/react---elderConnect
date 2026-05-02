
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../components/Toast";
import { fetchUser, updateUser } from "../../services/api";

export default function NurseProfile() {
  const { user, updateUserData } = useAuth();
  const showToast = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", password: "", license: "", qualification: "", experience: "", specialization: "" });
  const [saving, setSaving] = useState(false);

  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const { data } = await fetchUser(user.id);
        if (data) {
          updateUserData(data);
          setForm({ 
            name: data.full_name, 
            email: data.email, 
            phone: data.phone || "", 
            address: data.address || "", 
            password: "", 
            license: data.license_number || "", 
            qualification: data.qualification || "", 
            experience: data.experience_years || "", 
            specialization: data.specialization || "" 
          });
        }
      } catch (e) {
        console.error(e);
      }
    })();
  }, [user?.id]);

  const handleSave = async () => {
    setSaving(true);
    const body = { 
      full_name: form.name, 
      email: form.email, 
      phone: form.phone, 
      address: form.address, 
      license_number: form.license, 
      qualification: form.qualification, 
      experience_years: parseInt(form.experience) || 0, 
      specialization: form.specialization 
    };
    if (form.password) body.password = form.password;
    
    try {
      const { response, data } = await updateUser(user.id, body);
      if (response.ok) { 
        showToast("Professional profile updated successfully!"); 
        updateUserData(data); 
      } else { 
        showToast(data.detail || "Failed to update profile", "error"); 
      }
    } catch (e) {
      showToast("An error occurred during update", "error");
    } finally {
      setSaving(false);
    }
  };

  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.full_name || "N")}&background=3b82f6&color=fff&size=200&bold=true`;
  
  return (
    <div className="space-y-8 pb-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Professional Profile</h1>
          <p className="text-slate-500 font-medium mt-1">Manage your nursing credentials and account settings.</p>
        </div>
        <button 
          className="btn-primary-gradient px-10 py-4 shadow-emerald-100" 
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? <i className="fas fa-circle-notch animate-spin mr-2" /> : <i className="fas fa-save mr-2" />}
          {saving ? "Updating..." : "Save Professional Data"}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Avatar & Summary */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card-premium text-center py-12">
            <div className="relative inline-block mb-6">
              <img 
                src={avatarUrl} 
                alt="Avatar" 
                className="w-40 h-40 rounded-[2.5rem] shadow-xl shadow-blue-50 border-4 border-white" 
              />
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-blue-500 rounded-2xl flex items-center justify-center text-white shadow-lg border-4 border-white">
                <i className="fas fa-id-badge text-sm" />
              </div>
            </div>
            <h2 className="text-2xl font-black text-slate-900 leading-tight">{user?.full_name}</h2>
            <div className="flex flex-wrap justify-center items-center gap-2 mt-3">
              <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100">
                Registered Nurse
              </span>
              <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100">
                ⭐ {user?.rating || "New"}
              </span>
            </div>
            
            <div className="mt-8 pt-8 border-t border-slate-50 grid grid-cols-2 gap-4">
              <div>
                <p className="text-lg font-black text-slate-900">{form.experience || 0}y</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Experience</p>
              </div>
              <div>
                <p className="text-lg font-black text-slate-900">Active</p>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Status</p>
              </div>
            </div>
          </div>

          <div className="card-premium bg-slate-900 text-white border-none">
            <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-4 text-slate-400">Public Note</h4>
            <p className="text-slate-300 font-medium italic text-sm leading-relaxed">
              "Dedicated to providing compassionate care and emotional support to elderly patients."
            </p>
          </div>
        </div>

        {/* Right Column: Forms */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card-premium">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
              <i className="fas fa-user-md text-emerald-500" />
              Professional Credentials
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">License Number</label>
                <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.license} onChange={upd("license")} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Qualification</label>
                <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.qualification} onChange={upd("qualification")} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Specialization</label>
                <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.specialization} onChange={upd("specialization")} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Years of Experience</label>
                <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" type="number" value={form.experience} onChange={upd("experience")} />
              </div>
            </div>
          </div>

          <div className="card-premium">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
              <i className="fas fa-address-book text-emerald-500" />
              Contact Details
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.name} onChange={upd("name")} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.email} onChange={upd("email")} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.phone} onChange={upd("phone")} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Work Address</label>
                <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.address} onChange={upd("address")} />
              </div>
            </div>
          </div>

          <div className="card-premium">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
              <i className="fas fa-lock text-emerald-500" />
              Account Security
            </h3>
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Update Password</label>
              <input type="password" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.password} onChange={upd("password")} placeholder="Leave blank to keep existing password" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
