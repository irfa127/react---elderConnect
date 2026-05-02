
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { fetchUser, fetchNurseAppointments, checkReview } from "../../services/api";

export default function NurseDashboard() {
  const { user } = useAuth();
  const [pending, setPending] = useState("--");
  const [completed, setCompleted] = useState("--");
  const [ratingVal, setRatingVal] = useState(0);
  const [ratingLabel, setRatingLabel] = useState("--");
  const [nextVisit, setNextVisit] = useState(null);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const { data: userData } = await fetchUser(user.id);
        if (userData?.rating) {
          const r = Number(userData.rating);
          setRatingVal(r);
          if (r >= 4.5) setRatingLabel("EXCELLENT");
          else if (r >= 3.5) setRatingLabel("GOOD");
          else if (r >= 2.5) setRatingLabel("AVERAGE");
          else setRatingLabel("POOR");
        }

        const appointments = await fetchNurseAppointments(user.id);
        setPending(appointments.filter((a) => a.status === "PENDING").length);
        setCompleted(appointments.filter((a) => a.status === "COMPLETED").length);

        const now = new Date();
        const upcoming = appointments
          .filter((a) => a.status !== "COMPLETED")
          .filter((a) => {
            const datePart = a.appointment_date.split("T")[0];
            const [h, m] = a.appointment_time.split(":");
            return new Date(`${datePart}T${h.padStart(2, "0")}:${m.padStart(2, "0")}:00`) > now;
          })
          .sort((a, b) => new Date(a.appointment_date) - new Date(b.appointment_date));
        if (upcoming.length > 0) setNextVisit(upcoming[0]);

        const completedApts = appointments.filter((a) => (a.status || "").trim().toUpperCase() === "COMPLETED");
        const reviewChecks = await Promise.all(
          completedApts.slice(0, 10).map(async (apt) => {
            try {
              const data = await checkReview(apt.id);
              return data?.exists ? { apt, review: data } : null;
            } catch { return null; }
          })
        );
        setReviews(reviewChecks.filter(Boolean).slice(0, 5));
      } catch (e) { console.error("Dashboard error:", e); }
    })();
  }, [user]);

  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.full_name || "N")}&background=10b981&color=fff&bold=true`;

  return (
    <div className="space-y-8 pb-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 flex items-center gap-3">
            Welcome, {user?.full_name?.split(" ")[0]} 🩺
          </h1>
          <p className="text-slate-500 font-medium mt-1">Your care schedule for today is ready.</p>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-3 bg-white px-5 py-2.5 rounded-full border border-emerald-100 shadow-sm">
            <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
            <span className="text-xs font-black text-emerald-600 tracking-wider uppercase">Available</span>
          </div>
          
          <div className="flex items-center gap-4 bg-white p-2 pr-6 rounded-2xl shadow-sm border border-slate-100">
            <img src={avatarUrl} alt="Profile" className="w-12 h-12 rounded-xl shadow-inner" />
            <div>
              <div className="text-sm font-black text-slate-900">{user?.full_name}</div>
              <div className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">Registered Nurse</div>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm group transition-all hover:shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-bl-[4rem] -z-0 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10">
            <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-clock-rotate-left text-2xl" />
            </div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Pending Requests</span>
            <div className="text-4xl font-black text-slate-900">{pending}</div>
            <div className="mt-4 text-[10px] font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full w-fit">ACTION REQUIRED</div>
          </div>
        </div>

        <div className="p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm group transition-all hover:shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-[4rem] -z-0 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-circle-check text-2xl" />
            </div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Completed Tasks</span>
            <div className="text-4xl font-black text-slate-900">{completed}</div>
            <div className="mt-4 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full w-fit">WELL DONE</div>
          </div>
        </div>

        <div className="p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm group transition-all hover:shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-[4rem] -z-0 transition-transform group-hover:scale-110"></div>
          <div className="relative z-10">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <i className="fas fa-star text-2xl" />
            </div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Professional Rating</span>
            <div className="text-4xl font-black text-slate-900">{ratingVal.toFixed(1)} <span className="text-xl text-blue-300">/ 5</span></div>
            <div className="mt-4 text-[10px] font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full w-fit uppercase">{ratingLabel}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card-premium h-fit">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
              <i className="fas fa-calendar-day text-emerald-500" />
              Up Next: Home Visit
            </h3>
            <Link to="/nurse/portal" className="text-sm font-bold text-emerald-600 hover:underline">View All</Link>
          </div>
          
          {nextVisit ? (
            <div className="p-6 rounded-[2rem] bg-slate-50 border border-slate-100 flex items-center gap-6">
              <div className="w-20 h-20 bg-white rounded-3xl flex flex-col items-center justify-center shadow-sm border border-slate-100">
                <div className="text-2xl font-black text-emerald-600">{new Date(nextVisit.appointment_date).getDate()}</div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  {new Date(nextVisit.appointment_date).toLocaleString("default", { month: "short" })}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <img 
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(nextVisit.patient_name)}&background=random&bold=true`} 
                    className="w-8 h-8 rounded-full border-2 border-white shadow-sm" 
                    alt="" 
                  />
                  <h4 className="font-bold text-slate-900 truncate">{nextVisit.patient_name}</h4>
                </div>
                <p className="text-xs text-slate-500 font-medium flex items-center gap-2">
                  <i className="far fa-clock text-emerald-500" /> {nextVisit.appointment_time} 
                  <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                  {nextVisit.service_type || "General Care"}
                </p>
              </div>
              <Link to="/nurse/portal" className="p-3 bg-white rounded-xl text-emerald-600 shadow-sm border border-slate-100 hover:bg-emerald-500 hover:text-white transition-all">
                <i className="fas fa-arrow-right" />
              </Link>
            </div>
          ) : (
            <div className="p-10 border-2 border-dashed border-slate-100 rounded-[2rem] text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                <i className="fas fa-calendar-xmark text-2xl" />
              </div>
              <p className="text-slate-400 font-medium">No upcoming visits scheduled.</p>
            </div>
          )}
        </div>

        <div className="card-premium h-fit">
          <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3 mb-8">
            <i className="fas fa-star text-amber-400" />
            Recent Patient Reviews
          </h3>
          
          {reviews.length === 0 ? (
            <div className="p-10 border-2 border-dashed border-slate-100 rounded-[2rem] text-center">
              <p className="text-slate-400 font-medium">No patient feedback yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map(({ apt }) => (
                <div key={apt.id} className="p-4 rounded-2xl bg-white border border-slate-50 flex items-center gap-4 transition-all hover:shadow-sm">
                  <img 
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(apt.patient_name || "P")}&background=f1f5f9&color=64748b&bold=true`} 
                    className="w-10 h-10 rounded-full" 
                    alt="" 
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-slate-900 truncate">{apt.patient_name || "Patient"}</div>
                    <div className="text-[10px] text-slate-400 font-medium tracking-tight">
                      {new Date(apt.appointment_date).toLocaleDateString()} • {apt.service_type || "General Care"}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg text-amber-600">
                    <i className="fas fa-star text-[10px]" />
                    <span className="text-[10px] font-black">5.0</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
