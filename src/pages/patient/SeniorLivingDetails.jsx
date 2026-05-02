
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../components/Toast";
import Modal from "../../components/Modal";
import { fetchCommunityById, createInquiry, getErrorMessage } from "../../services/api";

export default function SeniorLivingDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const showToast = useToast();
  const [comm, setComm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ residentName: "", residentAge: "", relation: "", medicalNeeds: "" });
  
  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  useEffect(() => { 
    if (id) { 
      (async () => { 
        try { 
          const data = await fetchCommunityById(id);
          setComm(data); 
        } catch (e) { 
          console.error(e); 
        } finally {
          setLoading(false);
        }
      })(); 
    } 
  }, [id]);

  const handleInquiry = async (e) => {
    e.preventDefault();
    const data = { 
      community_id: id, 
      patient_id: user.id, 
      applicant_name: user.full_name, 
      applicant_email: user.email, 
      applicant_phone: user.phone || "N/A", 
      resident_name: form.residentName, 
      resident_age: form.residentAge, 
      relation: form.relation, 
      medical_needs: form.medicalNeeds, 
      status: "pending" 
    };
    const { response, data: res } = await createInquiry(data);
    if (response.ok) { 
      showToast("Inquiry Sent! The manager will contact you soon."); 
      setModalOpen(false); 
    } else { 
      showToast(getErrorMessage(res.detail), "error"); 
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-slate-400 font-bold">Loading community details...</p>
    </div>
  );

  if (!comm) return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold text-slate-900">Community not found.</h2>
      <Link to="/patient/senior-living" className="text-emerald-600 font-bold hover:underline mt-4 inline-block">Back to Directory</Link>
    </div>
  );

  return (
    <div className="space-y-8 pb-10">
      <header className="flex items-center gap-4">
        <Link to="/patient/senior-living" className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 border border-slate-100 hover:text-emerald-500 transition-colors">
          <i className="fas fa-arrow-left" />
        </Link>
        <div>
          <h1 className="text-3xl font-black text-slate-900">{comm.name}</h1>
          <p className="text-slate-500 font-medium flex items-center gap-2 mt-1">
            <i className="fas fa-location-dot text-emerald-500" />
            {comm.location}
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
          <div className="card-premium p-0 overflow-hidden group">
            <div className="h-[400px] relative overflow-hidden">
              <img 
                src={comm.image_url || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200"} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt={comm.name} 
              />
              <div className="absolute top-6 left-6">
                <span className="bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl shadow-lg">
                  {comm.specialty_label || "Premium Care"}
                </span>
              </div>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="flex flex-wrap gap-3">
                {(comm.facilities || "").split(",").filter(Boolean).map(f => (
                  <span key={f} className="px-3 py-1.5 bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest rounded-lg flex items-center gap-2">
                    <i className="fas fa-check-circle text-emerald-500" /> {f}
                  </span>
                ))}
              </div>

              <div className="prose prose-slate max-w-none">
                <h3 className="text-xl font-black text-slate-900 mb-4">About this community</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {comm.description || "No detailed description provided for this community yet."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-50">
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-emerald-500 shadow-sm">
                    <i className="fas fa-indian-rupee-sign text-xl" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Monthly Cost</div>
                    <div className="text-lg font-black text-slate-900">{comm.pricing || comm.price_range || "Contact for Price"}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-emerald-500 shadow-sm">
                    <i className="fas fa-bed text-xl" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Capacity</div>
                    <div className="text-lg font-black text-slate-900">{comm.total_beds || "N/A"} Beds</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6 sticky top-10">
          <div className="card-premium bg-slate-900 text-white border-none shadow-emerald-900/20">
            <h3 className="text-xl font-black mb-6 flex items-center gap-3">
              <i className="fas fa-envelope-open-text text-emerald-400" />
              Send Inquiry
            </h3>
            <p className="text-slate-400 text-sm font-medium mb-8">
              Interested in this home? Fill out the form below and the manager will get back to you with availability and details.
            </p>
            <button 
              className="btn-primary-gradient w-full py-4 shadow-emerald-500/20" 
              onClick={() => setModalOpen(true)}
            >
              Contact Facility Manager
            </button>
          </div>

          <div className="card-premium">
            <h4 className="text-sm font-black text-slate-900 mb-4">Contact Information</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                  <i className="fas fa-phone" />
                </div>
                <div className="text-sm font-bold text-slate-700">{comm.phone || "Contact via portal"}</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                  <i className="fas fa-id-card" />
                </div>
                <div className="text-sm font-bold text-slate-700">Reg ID: {comm.registration_id || "Verified"}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} maxWidth="500px">
        <div className="p-8">
          <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6 text-emerald-600">
            <i className="fas fa-paper-plane text-2xl" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">Request Information</h2>
          <p className="text-slate-500 font-medium mb-8">Please provide resident details for a better response.</p>
          
          <form onSubmit={handleInquiry} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Resident Full Name</label>
              <input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" required value={form.residentName} onChange={upd("residentName")} />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Resident Age</label>
                <input type="number" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" required value={form.residentAge} onChange={upd("residentAge")} />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Relation</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold text-slate-700" value={form.relation} onChange={upd("relation")} placeholder="e.g. Daughter" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Medical Needs / Notes</label>
              <textarea className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium text-slate-700 resize-none" rows="3" value={form.medicalNeeds} onChange={upd("medicalNeeds")} placeholder="e.g. Diabetics, wheelchair user..." />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <button type="button" className="py-4 rounded-2xl border-2 border-slate-100 text-slate-500 font-bold hover:bg-slate-50 transition-all" onClick={() => setModalOpen(false)}>Cancel</button>
              <button type="submit" className="btn-primary-gradient py-4">Send Inquiry</button>
            </div>
          </form>
        </div>
      </Modal>
    </div>
  );
}
