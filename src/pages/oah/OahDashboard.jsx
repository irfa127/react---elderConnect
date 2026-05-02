
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../components/Toast";
import { fetchManagerCommunities, fetchCommunityInquiries, updateInquiryStatus } from "../../services/api";

export default function OahDashboard() {
  const { user } = useAuth();
  const showToast = useToast();
  const [community, setCommunity] = useState(null);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ residents: "--", pending: "--", revenue: "--" });

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const comms = await fetchManagerCommunities(user.id);
        if (!comms || comms.length === 0) return;
        const comm = comms[0];
        setCommunity(comm);
        
        const price = parseInt((comm.pricing || "0").replace(/[^0-9]/g, "")) || 0;
        const inqs = await fetchCommunityInquiries(comm.id);
        setInquiries(inqs);
        
        const accepted = inqs.filter((i) => i.status === "accepted").length;
        const pending = inqs.filter((i) => i.status === "pending").length;
        const rev = accepted * price;
        
        setStats({ 
          residents: accepted, 
          pending, 
          revenue: rev >= 100000 ? `₹${(rev / 100000).toFixed(2)}L` : `₹${rev.toLocaleString("en-IN")}` 
        });
      } catch (e) { 
        console.error("Dashboard error:", e); 
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  const handleAccept = async (id) => {
    if (!window.confirm("Mark this inquiry as accepted?")) return;
    const res = await updateInquiryStatus(id, "accepted");
    if (res.ok) { 
      showToast("Inquiry accepted successfully!"); 
      // Refresh local state instead of reload
      setInquiries(prev => prev.map(inq => inq.booking_id === id ? { ...inq, status: "accepted" } : inq));
    } else {
      showToast("Failed to update inquiry status.", "error");
    }
  };

  return (
    <div className="space-y-8 pb-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 flex items-center gap-3">
            Dashboard <span className="text-emerald-500">|</span> {community?.name || "Care Facility"}
          </h1>
          <p className="text-slate-500 font-medium mt-1">Operational overview and resident inquiry management.</p>
        </div>
        <div className="flex items-center gap-4 bg-white p-2 pr-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 shadow-inner">
            <i className="fas fa-building-circle-check text-xl" />
          </div>
          <div>
            <div className="text-sm font-black text-slate-900 truncate max-w-[150px]">{community?.name || "Manager"}</div>
            <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Facility Admin</div>
          </div>
        </div>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-slate-400 font-bold">Calculating statistics...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-premium group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-[4rem] -z-0 transition-transform group-hover:scale-110"></div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                  <i className="fas fa-users-line text-2xl" />
                </div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Total Residents</span>
                <div className="text-4xl font-black text-slate-900">{stats.residents}</div>
                <div className="mt-4 text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full w-fit uppercase tracking-tighter">Current Occupancy</div>
              </div>
            </div>

            <div className="card-premium group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-bl-[4rem] -z-0 transition-transform group-hover:scale-110"></div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                  <i className="fas fa-envelope-open-text text-2xl" />
                </div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">New Inquiries</span>
                <div className="text-4xl font-black text-slate-900">{stats.pending}</div>
                <div className="mt-4 text-[10px] font-black text-amber-600 bg-amber-50 px-3 py-1 rounded-full w-fit uppercase tracking-tighter font-black">Action Required</div>
              </div>
            </div>

            <div className="card-premium group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-slate-900/5 rounded-bl-[4rem] -z-0 transition-transform group-hover:scale-110"></div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center mb-6">
                  <i className="fas fa-indian-rupee-sign text-2xl" />
                </div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Monthly Revenue</span>
                <div className="text-4xl font-black text-slate-900">{stats.revenue}</div>
                <div className="mt-4 text-[10px] font-black text-slate-500 bg-slate-100 px-3 py-1 rounded-full w-fit uppercase tracking-tighter">Est. Gross Billing</div>
              </div>
            </div>
          </div>

          <div className="card-premium overflow-hidden">
            <div className="flex items-center justify-between mb-8 px-2">
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
                <i className="fas fa-clock-rotate-left text-emerald-500" />
                Recent Inquiries & Move-ins
              </h3>
              <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase bg-slate-50 px-4 py-2 rounded-xl">
                Sorted by: Latest First
              </div>
            </div>

            {inquiries.length === 0 ? (
              <div className="bg-slate-50/50 rounded-[2rem] p-16 border-2 border-dashed border-slate-100 text-center">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-slate-200 shadow-sm">
                  <i className="fas fa-inbox text-3xl" />
                </div>
                <p className="text-slate-400 font-bold text-lg">No resident inquiries recorded yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {[...inquiries].reverse().map((inq) => {
                  const a = inq.applicant || {};
                  const isPending = inq.status === "pending";
                  return (
                    <div key={inq.booking_id} className="bg-white rounded-3xl p-6 border border-slate-50 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-all hover:shadow-md hover:border-emerald-100 group">
                      <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-colors shrink-0">
                          <i className="fas fa-user-check text-2xl" />
                        </div>
                        <div>
                          <div className="flex items-center gap-3 flex-wrap">
                            <h4 className="text-lg font-black text-slate-900">{inq.resident_name || a.name}</h4>
                            <span className="text-[10px] font-black text-slate-400 bg-slate-50 px-3 py-1 rounded-lg uppercase">
                              Age: {inq.resident_age || "N/A"}
                            </span>
                            <span className={`text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-widest ${isPending ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                              {inq.status}
                            </span>
                          </div>
                          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                              <i className="fas fa-calendar-day text-emerald-500" />
                              <span>Move-in: {inq.move_in_date || "To be decided"}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                              <i className="fas fa-droplet text-rose-500" />
                              <span>{a.blood_group || "N/A"}</span>
                            </div>
                            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                              <i className="fas fa-notes-medical text-amber-500" />
                              <span className="max-w-[200px] truncate">{a.medical_condition || "Routine care"}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-50">
                        {isPending ? (
                          <button 
                            className="btn-primary-gradient px-8 py-3" 
                            onClick={() => handleAccept(inq.booking_id)}
                          >
                            Accept Resident
                          </button>
                        ) : (
                          <div className="px-8 py-3 rounded-2xl bg-slate-100 text-slate-400 font-black uppercase text-[10px] tracking-[0.2em] flex items-center gap-2">
                            <i className="fas fa-check-circle" /> Accepted
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
