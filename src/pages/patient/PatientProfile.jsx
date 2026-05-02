
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../components/Toast";
import { fetchUser, updateUser } from "../../services/api";

export default function PatientProfile() {
  const { user, updateUserData } = useAuth();
  const showToast = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", password: "" });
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
            password: "" 
          }); 
        }
      } catch (e) {
        console.error(e);
      }
    })();
  }, [user?.id]);

  const handleSave = async () => {
    setSaving(true);
    const body = { full_name: form.name, email: form.email, phone: form.phone, address: form.address };
    if (form.password) body.password = form.password;
    
    try {
      const { response, data } = await updateUser(user.id, body);
      if (response.ok) { 
        showToast("Profile settings saved successfully!"); 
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

  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.full_name || "U")}&background=ecfdf5&color=10b981&bold=true&size=200`;

  return (
    <div className="space-y-8 pb-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Account Settings</h1>
          <p className="text-slate-500 font-medium mt-1">Manage your personal information and security preferences.</p>
        </div>
        <button 
          className="btn-primary-gradient px-10 py-4 shadow-emerald-100" 
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? <i className="fas fa-circle-notch animate-spin mr-2" /> : <i className="fas fa-check-double mr-2" />}
          {saving ? "Saving Changes..." : "Save Changes"}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Avatar Section */}
        <div className="lg:col-span-1">
          <div className="card-premium text-center py-12">
            <div className="relative inline-block mb-6">
              <img 
                src={avatarUrl} 
                alt="Avatar" 
                className="w-40 h-40 rounded-[2.5rem] shadow-xl shadow-emerald-50 border-4 border-white" 
              />
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-lg border-4 border-white cursor-pointer hover:scale-110 transition-transform">
                <i className="fas fa-camera text-sm" />
              </div>
            </div>
            <h2 className="text-2xl font-black text-slate-900 leading-tight">{user?.full_name}</h2>
            <p className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em] mt-2">Verified {user?.role}</p>
            
            <div className="mt-8 pt-8 border-t border-slate-50 grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-lg font-black text-slate-900">Active</p>
                <p className="text-[10px] font-black text-slate-400 uppercase">Status</p>
              </div>
              <div>
                <p className="text-lg font-black text-slate-900">2026</p>
                <p className="text-[10px] font-black text-slate-400 uppercase">Joined</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card-premium">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
              <i className="fas fa-user-circle text-emerald-500" />
              Personal Information
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.name} onChange={upd("name")} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                <input type="email" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.email} onChange={upd("email")} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                <input type="tel" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.phone} onChange={upd("phone")} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Primary Address</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.address} onChange={upd("address")} />
              </div>
            </div>
          </div>

          <div className="card-premium">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
              <i className="fas fa-shield-halved text-emerald-500" />
              Security Settings
            </h3>
            
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Change Password</label>
              <input 
                type="password" 
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" 
                value={form.password} 
                onChange={upd("password")} 
                placeholder="Type new password (leave blank to keep current)" 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
