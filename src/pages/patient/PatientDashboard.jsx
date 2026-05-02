
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../components/Toast";
import Modal from "../../components/Modal";
import StarRating from "../../components/StarRating";
import { fetchPatientAppointments, fetchPatientVitals, fetchPatientInquiries, submitReview } from "../../services/api";

export default function PatientDashboard() {
  const { user } = useAuth();
  const showToast = useToast();
  const [appointments, setAppointments] = useState([]);
  const [vitals, setVitals] = useState({ bp: "--", hr: "--", sugar: "--" });
  const [oahNotice, setOahNotice] = useState(null);
  const [recordsOpen, setRecordsOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewAptId, setReviewAptId] = useState(null);
  const [reviewNurse, setReviewNurse] = useState("");
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  const loadDashboard = async () => {
    if (!user) return;
    try {
      const apts = await fetchPatientAppointments(user.id);
      setAppointments(apts.sort((a, b) => new Date(b.appointment_date) - new Date(a.appointment_date)));
    } catch (e) { console.error(e); }
    try {
      const v = await fetchPatientVitals(user.id);
      if (v.length > 0) { const l = v[0]; setVitals({ bp: l.blood_pressure || "--", hr: l.heart_rate || "--", sugar: l.sugar_level || "--" }); }
    } catch (e) { console.error(e); }
    try {
      const inqs = await fetchPatientInquiries(user.id);
      const accepted = inqs.find((i) => i.status === "accepted");
      if (accepted) setOahNotice(accepted);
    } catch (e) { console.error(e); }
  };

  useEffect(() => { loadDashboard(); }, [user]);

  const openReview = (aptId, nurseName) => { setReviewAptId(aptId); setReviewNurse(nurseName); setRating(5); setReviewText(""); setReviewOpen(true); };

  const handleSubmitReview = async () => {
    try {
      const { response } = await submitReview({ appointment_id: reviewAptId, rating, comment: reviewText });
      if (response.ok) { showToast("Thank you for your feedback!"); setReviewOpen(false); setRecordsOpen(false); loadDashboard(); }
    } catch (e) { console.error(e); }
  };

  return (
    <div className="space-y-8 pb-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 flex items-center gap-3">
            Hello, {user?.full_name?.split(" ")[0]} <span className="animate-bounce">👋</span>
          </h1>
          <p className="text-slate-500 font-medium mt-1">Welcome to your health dashboard.</p>
        </div>
        <div className="flex items-center gap-4 bg-white p-2 pr-6 rounded-2xl shadow-sm border border-slate-100">
          <img 
            src={`https://ui-avatars.com/api/?name=${user?.full_name}&background=10b981&color=ffffff&bold=true`} 
            alt="Profile" 
            className="w-12 h-12 rounded-xl shadow-inner" 
          />
          <div>
            <div className="text-sm font-black text-slate-900">{user?.full_name}</div>
            <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Patient Portal</div>
          </div>
        </div>
      </header>

      {oahNotice && (
        <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-3xl flex items-center gap-6 animate-in slide-in-from-top duration-500">
          <div className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-200 shrink-0">
            <i className="fas fa-check text-white text-xl" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Old Age Home Placement Confirmed!</h3>
            <p className="text-emerald-700 font-medium">Successfully enrolled in <span className="font-bold underline">{oahNotice.old_age_home?.name}</span></p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Blood Pressure", value: vitals.bp, icon: "fa-heartpulse", color: "text-rose-500", bg: "bg-rose-50", border: "border-rose-100" },
          { label: "Heart Rate", value: `${vitals.hr} BPM`, icon: "fa-lungs", color: "text-blue-500", bg: "bg-blue-50", border: "border-blue-100" },
          { label: "Sugar Level", value: `${vitals.sugar} mg/dL`, icon: "fa-droplet", color: "text-emerald-500", bg: "bg-emerald-50", border: "border-emerald-100" }
        ].map((stat, idx) => (
          <div key={idx} className={`p-6 rounded-[2rem] bg-white border border-slate-100 shadow-sm transition-all hover:shadow-md group`}>
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110`}>
                <i className={`fas ${stat.icon} text-xl`} />
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</span>
            </div>
            <div className="text-3xl font-black text-slate-900">{stat.value}</div>
            <div className="mt-4 flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-50 w-fit px-3 py-1 rounded-full">
              <i className="fas fa-arrow-trend-up" />
              Stable
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card-premium h-fit">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
              <i className="fas fa-file-medical-alt text-emerald-500" />
              Health Reports
            </h3>
            <Link to="/patient/vitals" className="text-sm font-bold text-emerald-600 hover:underline">View All</Link>
          </div>
          <div className="p-10 border-2 border-dashed border-slate-100 rounded-3xl text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
              <i className="fas fa-folder-open text-2xl" />
            </div>
            <p className="text-slate-400 font-medium">No recent reports found.</p>
          </div>
          <Link to="/patient/vitals" className="btn-primary-gradient w-full py-4 mt-8">
            Track New Vitals
          </Link>
        </div>

        <div className="card-premium h-fit">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
              <i className="fas fa-history text-emerald-500" />
              Recent Appointments
            </h3>
            <button onClick={() => setRecordsOpen(true)} className="text-sm font-bold text-emerald-600 hover:underline">History</button>
          </div>
          
          {appointments.length === 0 ? (
            <div className="p-10 border-2 border-dashed border-slate-100 rounded-3xl text-center">
              <p className="text-slate-400 font-medium">No recent visits recorded.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {appointments.slice(0, 4).map((apt) => (
                <div key={apt.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-4 group transition-all hover:bg-white hover:shadow-md">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-emerald-500">
                    <i className="fas fa-user-nurse" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold text-slate-900">{apt.nurse_name || "Nurse Visit"}</div>
                    <div className="text-xs text-slate-400 font-medium">{new Date(apt.appointment_date).toLocaleDateString()}</div>
                  </div>
                  {!apt.has_review ? (
                    <button 
                      className="px-4 py-2 rounded-lg bg-emerald-100 text-emerald-700 text-[10px] font-bold hover:bg-emerald-500 hover:text-white transition-all uppercase tracking-wider" 
                      onClick={() => openReview(apt.id, apt.nurse_name || "Nurse")}
                    >
                      Review
                    </button>
                  ) : (
                    <span className="text-[10px] font-bold text-emerald-500 flex items-center gap-1 uppercase tracking-wider">
                      <i className="fas fa-star" /> Rated
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
          <button 
            className="w-full py-4 mt-8 rounded-2xl border-2 border-slate-100 text-slate-600 font-bold text-sm hover:bg-slate-50 hover:border-slate-200 transition-all flex items-center justify-center gap-2" 
            onClick={() => setRecordsOpen(true)}
          >
            View Full Medical History
          </button>
        </div>
      </div>

      {/* Records Modal */}
      <Modal isOpen={recordsOpen} onClose={() => setRecordsOpen(false)} maxWidth="800px">
        <div className="p-8">
          <h2 className="text-2xl font-black text-slate-900 mb-2">Booking Records</h2>
          <p className="text-slate-500 font-medium mb-8">Detailed history of all your appointments.</p>
          <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 scrollbar-thin">
            {appointments.map((apt) => {
              const s = (apt.status || "").trim().toUpperCase();
              const colors = { 
                PENDING: "bg-amber-100 text-amber-700", 
                ACCEPTED: "bg-blue-100 text-blue-700", 
                ON_THE_WAY: "bg-indigo-100 text-indigo-700", 
                ARRIVED: "bg-teal-100 text-teal-700", 
                COMPLETED: "bg-emerald-100 text-emerald-700", 
                REJECTED: "bg-rose-100 text-rose-700", 
                CANCELLED: "bg-rose-100 text-rose-700" 
              };
              return (
                <div key={apt.id} className="bg-white rounded-2xl p-5 border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:shadow-md">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                      <i className="fas fa-calendar-day" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{apt.nurse_name || "Nurse visit"}</h4>
                      <p className="text-xs text-slate-400 font-medium">
                        <i className="far fa-calendar-alt mr-1" /> {new Date(apt.appointment_date).toLocaleDateString()} at {apt.appointment_time}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between md:justify-end gap-4 w-full md:w-auto">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest ${colors[s] || "bg-slate-100 text-slate-600"}`}>
                      {s === "CANCELLED" ? "REJECTED" : apt.status}
                    </span>
                    {!apt.has_review ? (
                      <button className="btn-primary-gradient px-6 py-2 text-xs" onClick={() => openReview(apt.id, apt.nurse_name || "Nurse")}>Write Review</button>
                    ) : (
                      <span className="text-emerald-500 font-bold text-xs flex items-center gap-1"><i className="fas fa-star" /> Reviewed</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Modal>

      {/* Review Modal */}
      <Modal isOpen={reviewOpen} onClose={() => setReviewOpen(false)} maxWidth="450px">
        <div className="p-8 text-center">
          <div className="w-20 h-20 bg-emerald-100 rounded-3xl flex items-center justify-center mx-auto mb-6 text-emerald-600">
            <i className="fas fa-star-half-stroke text-3xl" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">Rate Your Experience</h2>
          <p className="text-slate-500 font-medium mb-8">How was your visit with <span className="text-emerald-600 font-bold">{reviewNurse}</span>?</p>
          
          <div className="mb-8 p-4 bg-slate-50 rounded-2xl inline-block">
            <StarRating rating={rating} onChange={setRating} />
          </div>
          
          <div className="text-left space-y-2 mb-8">
            <label className="text-sm font-bold text-slate-700 ml-1">Optional Comments</label>
            <textarea 
              value={reviewText} 
              onChange={(e) => setReviewText(e.target.value)} 
              placeholder="Tell us about the quality of care..." 
              className="w-full min-h-[120px] p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all resize-none font-medium text-slate-700" 
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <button className="py-4 rounded-2xl border-2 border-slate-100 text-slate-500 font-bold hover:bg-slate-50 transition-all" onClick={() => setReviewOpen(false)}>Cancel</button>
            <button className="btn-primary-gradient py-4" onClick={handleSubmitReview}>Submit Feedback</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
