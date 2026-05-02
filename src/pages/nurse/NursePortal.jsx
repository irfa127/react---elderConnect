
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../components/Toast";
import Modal from "../../components/Modal";
import { fetchNurseAppointments, updateAppointmentStatus, createVitals, getErrorMessage } from "../../services/api";

export default function NursePortal() {
  const { user } = useAuth();
  const showToast = useToast();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadAptId, setUploadAptId] = useState("");
  const [uploadPatientId, setUploadPatientId] = useState("");
  const [uploadName, setUploadName] = useState("");
  const [vitalForm, setVitalForm] = useState({ bp: "", hr: "", sugar: "", temp: "", notes: "" });

  const load = async () => {
    try {
      const apts = await fetchNurseAppointments(user.id);
      const seen = new Set();
      setAppointments(apts.filter((a) => { if (seen.has(a.id)) return false; seen.add(a.id); return true; }));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => { if (user) load(); }, [user]);

  const handleStatus = async (id, newStatus) => {
    const { response, data } = await updateAppointmentStatus(id, newStatus);
    if (response.ok) { 
      showToast(`Status updated to ${newStatus}`); 
      load(); 
    } else { 
      showToast(getErrorMessage(data.detail), "error"); 
    }
  };

  const openUpload = (aptId, patientId, name) => {
    setUploadAptId(aptId); 
    setUploadPatientId(patientId); 
    setUploadName(name);
    setVitalForm({ bp: "", hr: "", sugar: "", temp: "", notes: "" }); 
    setUploadOpen(true);
  };

  const finalizeUpload = async () => {
    try {
      if (vitalForm.bp || vitalForm.hr || vitalForm.sugar) {
        await createVitals({ 
          patient_id: parseInt(uploadPatientId), 
          nurse_id: user.id, 
          blood_pressure: vitalForm.bp, 
          heart_rate: vitalForm.hr ? parseInt(vitalForm.hr) : null, 
          sugar_level: vitalForm.sugar ? parseInt(vitalForm.sugar) : null, 
          temperature: vitalForm.temp 
        });
      }
      await updateAppointmentStatus(uploadAptId, "COMPLETED", vitalForm.notes);
      setUploadOpen(false); 
      load();
      showToast("Visit completed and vitals uploaded!");
    } catch (e) { 
      console.error(e); 
      showToast("Failed to complete visit", "error");
    }
  };

  const getAge = (dob) => { 
    if (!dob) return "N/A"; 
    try { 
      const b = new Date(dob); 
      const t = new Date(); 
      let a = t.getFullYear() - b.getFullYear(); 
      const m = t.getMonth() - b.getMonth(); 
      if (m < 0 || (m === 0 && t.getDate() < b.getDate())) a--; 
      return a; 
    } catch { return "N/A"; } 
  };

  return (
    <div className="space-y-8 pb-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Appointment Portal</h1>
          <p className="text-slate-500 font-medium mt-1">Manage your active visits and provide specialized care to patients.</p>
        </div>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-slate-400 font-bold">Fetching assignments...</p>
        </div>
      ) : appointments.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] p-20 border-2 border-dashed border-slate-100 text-center">
          <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-200">
            <i className="fas fa-calendar-check text-4xl" />
          </div>
          <h3 className="text-xl font-bold text-slate-400">All caught up! No active appointments.</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {appointments.map((apt) => {
            const s = (apt.status || "").trim().toUpperCase();
            const colors = { 
              PENDING: "bg-amber-100 text-amber-700 border-amber-200", 
              ACCEPTED: "bg-blue-100 text-blue-700 border-blue-200", 
              ON_THE_WAY: "bg-indigo-100 text-indigo-700 border-indigo-200",
              ARRIVED: "bg-emerald-100 text-emerald-700 border-emerald-200",
              COMPLETED: "bg-slate-100 text-slate-700 border-slate-200",
              REJECTED: "bg-rose-100 text-rose-700 border-rose-200", 
              CANCELLED: "bg-rose-100 text-rose-700 border-rose-200" 
            };

            const isPending = s === "PENDING";
            const isAccepted = s === "ACCEPTED";
            const isOnWay = s === "ON_THE_WAY";
            const isArrived = s === "ARRIVED";
            const isCompleted = s === "COMPLETED";
            const isRejected = s === "REJECTED" || s === "CANCELLED";

            return (
              <div key={apt.id} className="card-premium overflow-hidden group">
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Left Section: Patient Info */}
                  <div className="lg:w-1/3">
                    <div className="flex items-center gap-6 mb-8">
                      <div className="relative">
                        <img 
                          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(apt.patient_name)}&background=10b981&color=ffffff&bold=true`} 
                          className="w-20 h-20 rounded-3xl shadow-lg shadow-emerald-100" 
                          alt="" 
                        />
                        <div className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-lg border-2 border-white shadow-md text-[10px] font-black uppercase tracking-widest ${colors[s] || "bg-slate-100"}`}>
                          {s.replace(/_/g, " ")}
                        </div>
                      </div>
                      <div>
                        <h2 className="text-2xl font-black text-slate-900 leading-tight">{apt.patient_name}</h2>
                        <p className="text-emerald-600 font-bold text-xs uppercase tracking-widest mt-1">Visit ID: #{apt.id}</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-slate-50 rounded-2xl border border-slate-100">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Age / Gender</span>
                        <span className="text-sm font-bold text-slate-700">{getAge(apt.patient_dob)} yrs / {apt.patient_gender || "N/A"}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-slate-50 rounded-2xl border border-slate-100">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Blood Group</span>
                        <span className="text-sm font-bold text-rose-500">{apt.patient_blood_group || "N/A"}</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-slate-50 rounded-2xl border border-slate-100">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mobility</span>
                        <span className="text-sm font-bold text-slate-700">{apt.patient_mobility_status || "N/A"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Section: Details & Actions */}
                  <div className="lg:w-2/3 flex flex-col justify-between">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Schedule</p>
                        <div className="flex items-center gap-2 font-bold text-slate-700 text-sm">
                          <i className="far fa-calendar-alt text-emerald-500" />
                          {new Date(apt.appointment_date).toLocaleDateString()}
                          <span className="w-1 h-1 bg-slate-300 rounded-full mx-1"></span>
                          <i className="far fa-clock text-emerald-500" />
                          {apt.appointment_time}
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Emergency Contact</p>
                        <p className="font-bold text-slate-700 text-sm">{apt.patient_emergency_contact_name || "N/A"}</p>
                        <p className="text-xs text-slate-400 font-bold tracking-tight">{apt.patient_emergency_contact_phone || ""}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Medical Condition</p>
                        <p className="font-bold text-amber-600 text-sm">{apt.patient_medical_condition || "Routine Checkup"}</p>
                      </div>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 mb-8">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Patient's Notes / Request</p>
                      <p className="text-slate-600 font-medium italic">"{apt.notes || "No extra notes provided."}"</p>
                    </div>

                    <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-50">
                      {isRejected && <div className="text-rose-500 font-black uppercase text-xs tracking-widest px-6 py-3 border border-rose-100 rounded-2xl"><i className="fas fa-times-circle mr-2" /> Visit Cancelled</div>}
                      {isCompleted && <div className="text-emerald-500 font-black uppercase text-xs tracking-widest px-6 py-3 bg-emerald-50 rounded-2xl"><i className="fas fa-check-circle mr-2" /> Visit Completed</div>}
                      
                      {isPending && (
                        <>
                          <button className="flex-1 btn-primary-gradient px-10 py-4 shadow-emerald-100" onClick={() => handleStatus(apt.id, "ACCEPTED")}>Accept Appointment</button>
                          <button className="px-10 py-4 rounded-2xl border-2 border-rose-100 text-rose-500 font-black uppercase text-xs tracking-widest hover:bg-rose-50 transition-all" onClick={() => handleStatus(apt.id, "CANCELLED")}>Reject</button>
                        </>
                      )}
                      
                      {isAccepted && <button className="flex-1 btn-primary-gradient px-10 py-4" onClick={() => handleStatus(apt.id, "ON_THE_WAY")}>Start Journey (On the Way)</button>}
                      {isOnWay && <button className="flex-1 btn-primary-gradient px-10 py-4 bg-indigo-600" onClick={() => handleStatus(apt.id, "ARRIVED")}>Mark as Arrived</button>}
                      {isArrived && <button className="flex-1 btn-primary-gradient px-10 py-4 bg-emerald-600" onClick={() => openUpload(apt.id, apt.patient_id, apt.patient_name)}>Complete Visit & Record Vitals</button>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Upload Vitals Modal */}
      <Modal isOpen={uploadOpen} onClose={() => setUploadOpen(false)} maxWidth="600px">
        <div className="p-10">
          <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center mx-auto mb-8 text-emerald-500 shadow-inner">
            <i className="fas fa-file-medical text-3xl" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-2 text-center">Visit Completion</h2>
          <p className="text-slate-500 font-medium mb-10 text-center">Record the health vitals for <span className="text-emerald-600 font-bold">{uploadName}</span> before closing the session.</p>
          
          <div className="space-y-6 mb-10">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Blood Pressure</label>
                <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold" placeholder="120/80" value={vitalForm.bp} onChange={(e) => setVitalForm({ ...vitalForm, bp: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Heart Rate (BPM)</label>
                <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold" type="number" placeholder="72" value={vitalForm.hr} onChange={(e) => setVitalForm({ ...vitalForm, hr: e.target.value })} />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Sugar Level (mg/dL)</label>
                <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold" type="number" placeholder="110" value={vitalForm.sugar} onChange={(e) => setVitalForm({ ...vitalForm, sugar: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Temperature (°F)</label>
                <input className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-bold" placeholder="98.6" value={vitalForm.temp} onChange={(e) => setVitalForm({ ...vitalForm, temp: e.target.value })} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Clinical Notes (Internal)</label>
              <textarea className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium resize-none" rows="4" placeholder="Any specific observations during the visit..." value={vitalForm.notes} onChange={(e) => setVitalForm({ ...vitalForm, notes: e.target.value })} />
            </div>
          </div>
          
          <button className="btn-primary-gradient w-full py-5 shadow-emerald-200 shadow-xl" onClick={finalizeUpload}>Complete Visit & Upload Data</button>
        </div>
      </Modal>
    </div>
  );
}
