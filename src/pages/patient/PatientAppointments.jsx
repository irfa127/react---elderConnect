
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../components/Toast";
import Modal from "../../components/Modal";
import StarRating from "../../components/StarRating";
import { fetchPatientAppointments, fetchNurses, createAppointment, submitReview, getErrorMessage } from "../../services/api";

export default function PatientAppointments() {
  const { user } = useAuth();
  const showToast = useToast();
  const [appointments, setAppointments] = useState([]);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [nurses, setNurses] = useState([]);
  const [step, setStep] = useState("nurses");
  const [selectedNurse, setSelectedNurse] = useState(null);
  const [bookDate, setBookDate] = useState("");
  const [bookTime, setBookTime] = useState("");
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewAptId, setReviewAptId] = useState(null);
  const [reviewNurse, setReviewNurse] = useState("");
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  const load = async () => { 
    if (!user) return; 
    try { 
      const a = await fetchPatientAppointments(user.id); 
      setAppointments(a.sort((x, y) => new Date(y.appointment_date) - new Date(x.appointment_date))); 
    } catch (e) { console.error(e); } 
  };
  
  useEffect(() => { load(); }, [user]);

  const openBooking = async () => { 
    setBookingOpen(true); 
    setStep("nurses"); 
    try { 
      const n = await fetchNurses(); 
      setNurses(n); 
    } catch (e) { console.error(e); } 
  };

  const finalizeBooking = async () => {
    if (!bookDate || !bookTime) { showToast("Select date and time", "error"); return; }
    const dt = new Date(bookDate + "T" + bookTime);
    if (dt < new Date()) { showToast("Cannot book in the past", "error"); return; }
    const { response, data } = await createAppointment({ 
      patient_id: user.id, 
      nurse_id: selectedNurse.id, 
      appointment_date: dt.toISOString(), 
      appointment_time: bookTime, 
      service_type: "General Care", 
      notes: "Request" 
    });
    if (response.ok) { 
      showToast("Appointment requested!"); 
      setBookingOpen(false); 
      load(); 
    } else { 
      showToast(getErrorMessage(data.detail), "error"); 
    }
  };

  const handleReview = async () => {
    const { response } = await submitReview({ appointment_id: reviewAptId, rating, comment: reviewText });
    if (response.ok) { showToast("Thank you!"); setReviewOpen(false); load(); }
  };

  return (
    <div className="space-y-8 pb-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900">My Appointments</h1>
          <p className="text-slate-500 font-medium mt-1">Manage and track your scheduled care visits.</p>
        </div>
        <button 
          className="btn-primary-gradient px-8 py-4 flex items-center gap-2 group" 
          onClick={openBooking}
        >
          <i className="fas fa-plus transition-transform group-hover:rotate-90" /> 
          Book Appointment
        </button>
      </header>

      <div className="grid grid-cols-1 gap-6">
        {appointments.length === 0 ? (
          <div className="bg-white rounded-[2.5rem] p-20 border-2 border-dashed border-slate-100 text-center">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-200">
              <i className="fas fa-calendar-times text-4xl" />
            </div>
            <h3 className="text-xl font-bold text-slate-400">No appointments scheduled yet.</h3>
          </div>
        ) : (
          appointments.map((apt) => {
            const s = (apt.status || "").trim().toUpperCase();
            const colors = { 
              PENDING: "bg-amber-100 text-amber-700", 
              ACCEPTED: "bg-blue-100 text-blue-700", 
              COMPLETED: "bg-emerald-100 text-emerald-700", 
              REJECTED: "bg-rose-100 text-rose-700", 
              CANCELLED: "bg-rose-100 text-rose-700" 
            };
            return (
              <div key={apt.id} className="card-premium">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div className="flex items-center gap-6">
                    <img 
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(apt.nurse_name || "N")}&background=10b981&color=ffffff&bold=true`} 
                      className="w-16 h-16 rounded-2xl shadow-sm" 
                      alt="" 
                    />
                    <div>
                      <h2 className="text-xl font-black text-slate-900">{apt.nurse_name || "Care Professional"}</h2>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{apt.service_type || "General Care"}</span>
                        <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${colors[s] || "bg-slate-100 text-slate-600"}`}>
                          {s === "CANCELLED" ? "Rejected" : apt.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
                    <div className="flex-1 md:flex-none flex items-center gap-6 px-6 py-3 bg-slate-50 rounded-2xl border border-slate-100 text-sm font-bold text-slate-600 w-full sm:w-auto">
                      <span className="flex items-center gap-2">
                        <i className="far fa-calendar-alt text-emerald-500" />
                        {new Date(apt.appointment_date).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                      <span className="w-px h-4 bg-slate-200"></span>
                      <span className="flex items-center gap-2">
                        <i className="far fa-clock text-emerald-500" />
                        {apt.appointment_time}
                      </span>
                    </div>

                    {s === "COMPLETED" && !apt.has_review && (
                      <button 
                        className="w-full sm:w-auto btn-primary-gradient px-8 py-3 text-sm" 
                        onClick={() => { setReviewAptId(apt.id); setReviewNurse(apt.nurse_name || "Nurse"); setRating(5); setReviewText(""); setReviewOpen(true); }}
                      >
                        Rate Service
                      </button>
                    )}
                    {apt.has_review && (
                      <div className="w-full sm:w-auto px-6 py-3 bg-emerald-50 rounded-2xl border border-emerald-100 text-emerald-600 font-black text-xs uppercase tracking-widest text-center">
                        <i className="fas fa-check-circle mr-2" /> Reviewed
                      </div>
                    )}
                  </div>
                </div>
                {apt.notes && (
                  <div className="mt-6 pt-6 border-t border-slate-50 flex gap-4">
                    <div className="w-1 h-10 bg-emerald-100 rounded-full"></div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Your Request Notes</p>
                      <p className="text-slate-600 font-medium italic">"{apt.notes}"</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Booking Modal */}
      <Modal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} maxWidth="750px">
        <div className="p-10">
          {step === "nurses" ? (
            <>
              <h2 className="text-3xl font-black text-slate-900 mb-2">Choose a Professional</h2>
              <p className="text-slate-500 font-medium mb-10">Select from our verified nursing professionals.</p>
              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 scrollbar-thin">
                {nurses.map((n) => (
                  <div key={n.id} className="p-6 bg-white border border-slate-100 rounded-[2rem] flex flex-col sm:flex-row items-center gap-6 group hover:shadow-md hover:border-emerald-100 transition-all duration-300">
                    <img 
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(n.full_name)}&background=f1f5f9&color=10b981&bold=true`} 
                      className="w-20 h-20 rounded-2xl shadow-inner group-hover:scale-105 transition-transform" 
                      alt="" 
                    />
                    <div className="flex-1 text-center sm:text-left">
                      <h4 className="text-xl font-black text-slate-900">{n.full_name}</h4>
                      <div className="flex flex-wrap justify-center sm:justify-start items-center gap-x-4 gap-y-1 mt-1">
                        <span className="text-sm font-bold text-emerald-600 uppercase tracking-tight">{n.specialization || "General Nurse"}</span>
                        <div className="flex items-center gap-1 text-amber-500 font-black text-xs">
                          <i className="fas fa-star" /> {n.rating || "NEW"}
                        </div>
                      </div>
                      <div className="flex items-center justify-center sm:justify-start gap-4 mt-3 text-xs font-bold text-slate-400">
                        <span><i className="fas fa-briefcase text-slate-300 mr-1" /> {n.experience_years || 0}+ Years</span>
                        <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                        <span className="truncate max-w-[150px]"><i className="fas fa-location-dot text-slate-300 mr-1" /> {n.address || "Area Covered"}</span>
                      </div>
                    </div>
                    <button 
                      className="btn-primary-gradient px-8 py-3 whitespace-nowrap shadow-emerald-200 shadow-lg" 
                      onClick={() => { setSelectedNurse(n); setStep("schedule"); }}
                    >
                      Book Visit
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="max-w-md mx-auto text-center">
              <div className="w-24 h-24 bg-emerald-50 rounded-3xl flex items-center justify-center mx-auto mb-8 text-emerald-500">
                <i className="fas fa-calendar-check text-4xl" />
              </div>
              <h2 className="text-3xl font-black text-slate-900 mb-2">Finalize Booking</h2>
              <p className="text-slate-500 font-medium mb-10">Schedule your visit with <span className="text-emerald-600 font-bold">{selectedNurse?.full_name}</span></p>
              
              <div className="space-y-6 text-left mb-10">
                <div className="space-y-2">
                  <label className="text-sm font-black text-slate-700 ml-1">Appointment Date</label>
                  <input type="date" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold" value={bookDate} onChange={(e) => setBookDate(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-black text-slate-700 ml-1">Preferred Time</label>
                  <input type="time" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold" value={bookTime} onChange={(e) => setBookTime(e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="py-4 rounded-2xl border-2 border-slate-100 text-slate-500 font-bold hover:bg-slate-50 transition-all" onClick={() => setStep("nurses")}>Back</button>
                <button className="btn-primary-gradient py-4 shadow-emerald-200 shadow-lg" onClick={finalizeBooking}>Confirm Visit</button>
              </div>
            </div>
          )}
        </div>
      </Modal>

      {/* Review Modal */}
      <Modal isOpen={reviewOpen} onClose={() => setReviewOpen(false)} maxWidth="450px">
        <div className="p-10 text-center">
          <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center mx-auto mb-8 text-emerald-500">
            <i className="fas fa-star-half-stroke text-3xl" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">Rate Care Experience</h2>
          <p className="text-slate-500 font-medium mb-8">How was your session with <span className="font-bold text-emerald-600">{reviewNurse}</span>?</p>
          
          <div className="bg-slate-50 p-6 rounded-3xl mb-8 flex justify-center">
            <StarRating rating={rating} onChange={setRating} />
          </div>

          <textarea 
            value={reviewText} 
            onChange={(e) => setReviewText(e.target.value)} 
            placeholder="Share your feedback on the quality of care..." 
            className="w-full min-h-[150px] p-6 bg-slate-50 border border-slate-100 rounded-[2rem] outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all resize-none font-medium text-slate-700 mb-8" 
          />
          
          <div className="grid grid-cols-2 gap-4">
            <button className="py-4 rounded-2xl border-2 border-slate-100 text-slate-500 font-bold hover:bg-slate-50 transition-all" onClick={() => setReviewOpen(false)}>Maybe Later</button>
            <button className="btn-primary-gradient py-4 shadow-emerald-200 shadow-lg" onClick={handleReview}>Submit Review</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
