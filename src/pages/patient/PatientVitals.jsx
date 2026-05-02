
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { fetchPatientVitals } from "../../services/api";

export default function PatientVitals() {
  const { user } = useAuth();
  const [latestByType, setLatestByType] = useState({});
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const vitals = await fetchPatientVitals(user.id);
        vitals.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        const measurements = [];
        vitals.forEach((r) => {
          const d = r.created_at;
          if (r.blood_pressure) measurements.push({ vital_type: "Blood Pressure", value: r.blood_pressure, unit: "mmHg", date: d, color: "text-blue-500", icon: "fa-heart-pulse", bg: "bg-blue-50" });
          if (r.heart_rate) measurements.push({ vital_type: "Heart Rate", value: r.heart_rate, unit: "BPM", date: d, color: "text-rose-500", icon: "fa-lungs", bg: "bg-rose-50" });
          if (r.sugar_level) measurements.push({ vital_type: "Blood Sugar", value: r.sugar_level, unit: "mg/dL", date: d, color: "text-emerald-500", icon: "fa-droplet", bg: "bg-emerald-50" });
          if (r.temperature) measurements.push({ vital_type: "Temperature", value: r.temperature, unit: "°F", date: d, color: "text-amber-500", icon: "fa-temperature-half", bg: "bg-amber-50" });
        });
        const latest = {};
        measurements.forEach((m) => { if (!latest[m.vital_type]) latest[m.vital_type] = m; });
        setLatestByType(latest);
        setHistory(measurements.slice(0, 15));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  return (
    <div className="space-y-8 pb-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Health Vitals</h1>
          <p className="text-slate-500 font-medium mt-1">Track and monitor your daily health metrics with precision.</p>
        </div>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-slate-400 font-bold">Retrieving health data...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.values(latestByType).map((v) => (
              <div className="card-premium group" key={v.vital_type}>
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-12 h-12 ${v.bg} ${v.color} rounded-2xl flex items-center justify-center shadow-sm transition-transform group-hover:scale-110`}>
                    <i className={`fas ${v.icon} text-xl`} />
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                    Latest
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <div className="text-4xl font-black text-slate-900 leading-none">{v.value}</div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">{v.unit}</div>
                </div>
                <div className="mt-2 text-lg font-black text-slate-800">{v.vital_type}</div>
                <div className="mt-6 flex items-center justify-between">
                  <div className={`text-[10px] font-black ${v.color} uppercase tracking-widest bg-white border border-slate-50 px-3 py-1 rounded-full`}>
                    {new Date(v.date).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                  </div>
                  <div className="flex items-center gap-1 text-emerald-500 text-[10px] font-black uppercase tracking-widest">
                    <i className="fas fa-arrow-trend-up" /> Stable
                  </div>
                </div>
              </div>
            ))}
            {Object.keys(latestByType).length === 0 && (
              <div className="col-span-full bg-white rounded-[2.5rem] p-12 border-2 border-dashed border-slate-100 text-center text-slate-400 font-bold">
                No vital signs recorded yet.
              </div>
            )}
          </div>

          <div className="card-premium overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
                <i className="fas fa-clock-rotate-left text-emerald-500" />
                Vitals History
              </h3>
            </div>
            
            {history.length > 0 ? (
              <div className="overflow-x-auto -mx-6">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50">
                      <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Date & Time</th>
                      <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Metric Type</th>
                      <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Reading</th>
                      <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">Trend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((m, i) => {
                      const d = new Date(m.date);
                      return (
                        <tr key={i} className="hover:bg-slate-50 transition-colors group">
                          <td className="px-8 py-6 border-b border-slate-50">
                            <div className="flex flex-col">
                              <span className="text-slate-900 font-bold">{d.toLocaleDateString()}</span>
                              <span className="text-[10px] text-slate-400 font-black uppercase">{d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                            </div>
                          </td>
                          <td className="px-8 py-6 border-b border-slate-50">
                            <span className={`inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest ${m.color}`}>
                              <i className={`fas ${m.icon} text-[10px]`} /> {m.vital_type}
                            </span>
                          </td>
                          <td className="px-8 py-6 border-b border-slate-50">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-xl font-black text-slate-900">{m.value}</span>
                              <span className="text-[10px] font-bold text-slate-400 uppercase">{m.unit}</span>
                            </div>
                          </td>
                          <td className="px-8 py-6 border-b border-slate-50">
                            <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase tracking-widest">
                              Stable
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-12 text-center text-slate-400 font-medium italic">
                No historical records available.
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
