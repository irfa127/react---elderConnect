
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signupUser, getErrorMessage } from "../services/api";

const roles = [
  { value: "patient", icon: "fas fa-user", label: "Patient" },
  { value: "nurse", icon: "fas fa-user-nurse", label: "Nurse" },
  { value: "oah_manager", icon: "fas fa-building", label: "Care Home" },
];

export default function Signup() {
  const [role, setRole] = useState("patient");
  const [form, setForm] = useState({ fullName: "", username: "", phone: "", email: "", password: "", address: "", dob: "", gender: "", bloodGroup: "", mobilityStatus: "", emergencyName: "", emergencyPhone: "", medicalCondition: "", licenseNumber: "", experienceYears: "", qualification: "", specialization: "", governmentId: "", totalBeds: "", regCertificate: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    if (!form.fullName) { setError("Full Name is required."); return; }
    if (!form.username) { setError("Username is required."); return; }
    if (!form.email.includes("@")) { setError("Valid email required."); return; }
    if (form.password.length < 6) { setError("Password must be 6+ characters."); return; }

    const userData = {
      email: form.email, username: form.username, full_name: form.fullName, password: form.password, role, phone: form.phone, address: form.address,
      dob: form.dob, gender: form.gender, blood_group: form.bloodGroup, emergency_contact_name: form.emergencyName, emergency_contact_phone: form.emergencyPhone, medical_condition: form.medicalCondition, mobility_status: form.mobilityStatus,
      license_number: form.licenseNumber, experience_years: parseInt(form.experienceYears) || null, qualification: form.qualification, specialization: form.specialization, government_id: form.governmentId,
      total_beds: parseInt(form.totalBeds) || null, registration_certificate: form.regCertificate,
    };

    try {
      const { response, data } = await signupUser(userData);
      if (response.ok) {
        login(data.access_token, data.user);
        setSuccess("Account created! Redirecting...");
        setTimeout(() => {
          if (data.user.role === "patient") navigate("/patient/dashboard");
          else if (data.user.role === "nurse") navigate("/nurse/dashboard");
          else navigate("/oah/dashboard");
        }, 1500);
      } else { setError(getErrorMessage(data.detail)); }
    } catch (err) { setError("Connection error. Please check backend."); }
  };

  return (
    <div className="min-h-screen py-12 flex items-center justify-center bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-100 via-slate-50 to-emerald-50 px-6">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 text-3xl font-black text-emerald-600 mb-4 transition-transform hover:scale-105">
            <div className="bg-emerald-100 p-3 rounded-2xl shadow-sm border border-emerald-200">
              <i className="fas fa-heart-pulse text-emerald-600" />
            </div>
            <span>Elder<span className="text-slate-900">Connect</span></span>
          </Link>
        </div>

        <div className="bg-white/90 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-400 to-teal-500"></div>

          <div className="mb-10 text-center">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Create Account</h1>
            <p className="text-slate-500 font-medium">Join our community of care</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-bold flex items-center gap-3 animate-shake">
              <i className="fas fa-circle-exclamation text-lg" />
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-bold flex items-center gap-3">
              <i className="fas fa-circle-check text-lg" />
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-700 ml-1">I am a...</label>
              <div className="grid grid-cols-3 gap-4">
                {roles.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setRole(r.value)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                      role === r.value 
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700 ring-4 ring-emerald-500/10" 
                      : "border-slate-100 bg-slate-50 text-slate-500 hover:border-emerald-200 hover:bg-emerald-50/30"
                    }`}
                  >
                    <i className={`${r.icon} text-xl ${role === r.value ? "text-emerald-600" : "text-slate-400"}`} />
                    <span className="text-xs font-bold">{r.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">{role === "oah_manager" ? "Care Home Name" : "Full Name"}</label>
              <input 
                type="text" 
                className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" 
                placeholder={role === "oah_manager" ? "e.g. Sunrise Senior Living" : "e.g. John Doe"}
                required 
                value={form.fullName} 
                onChange={upd("fullName")} 
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Username</label>
                <input type="text" className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" required value={form.username} onChange={upd("username")} placeholder="johndoe123" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Phone Number</label>
                <input type="tel" className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" value={form.phone} onChange={upd("phone")} placeholder="+1 (555) 000-0000" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
              <input type="email" className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" required value={form.email} onChange={upd("email")} placeholder="your.email@example.com" />
            </div>

            {role === "patient" && (
              <div className="space-y-6 pt-4 border-t border-slate-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Date of Birth</label>
                    <input type="date" className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" value={form.dob} onChange={upd("dob")} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Gender</label>
                    <select className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" value={form.gender} onChange={upd("gender")}>
                      <option value="">Select</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Blood Group</label>
                    <select className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" value={form.bloodGroup} onChange={upd("bloodGroup")}>
                      <option value="">Select</option>
                      {["A+","A-","B+","B-","O+","O-","AB+","AB-"].map(b=><option key={b}>{b}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Mobility Status</label>
                    <select className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" value={form.mobilityStatus} onChange={upd("mobilityStatus")}>
                      <option value="">Select</option>
                      <option>Walking</option>
                      <option>Walking Support</option>
                      <option>Wheelchair</option>
                      <option>Bedridden</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Emergency Contact Name</label>
                    <input type="text" className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" value={form.emergencyName} onChange={upd("emergencyName")} placeholder="e.g. Spouse, Child" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Emergency Phone</label>
                    <input type="tel" className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" value={form.emergencyPhone} onChange={upd("emergencyPhone")} placeholder="+1 (555) 000-0000" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Medical Condition (Optional)</label>
                  <textarea className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50 resize-none" rows="2" value={form.medicalCondition} onChange={upd("medicalCondition")} placeholder="List any chronic conditions or allergies..." />
                </div>
              </div>
            )}

            {role === "nurse" && (
              <div className="space-y-6 pt-4 border-t border-slate-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">License Number</label>
                    <input type="text" className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" value={form.licenseNumber} onChange={upd("licenseNumber")} placeholder="RN-12345678" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Experience (Years)</label>
                    <input type="number" className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" value={form.experienceYears} onChange={upd("experienceYears")} placeholder="5" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Qualification</label>
                    <select className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" value={form.qualification} onChange={upd("qualification")}>
                      <option value="">Select</option>
                      <option>GNM</option>
                      <option>BSc Nursing</option>
                      <option>Diploma</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Specialization</label>
                    <select className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" value={form.specialization} onChange={upd("specialization")}>
                      <option value="">Select</option>
                      <option>Elder care</option>
                      <option>ICU care</option>
                      <option>Bedridden patient care</option>
                      <option>Post-surgery care</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Government ID Number</label>
                  <input type="text" className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" value={form.governmentId} onChange={upd("governmentId")} placeholder="SSN or Aadhaar" />
                </div>
              </div>
            )}

            {role === "oah_manager" && (
              <div className="space-y-6 pt-4 border-t border-slate-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Total Beds Available</label>
                    <input type="number" className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" value={form.totalBeds} onChange={upd("totalBeds")} placeholder="50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Registration Number</label>
                    <input type="text" className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" value={form.regCertificate} onChange={upd("regCertificate")} placeholder="REG-123456" />
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Security Password</label>
                <div className="relative group">
                  <input 
                    type={showPwd ? "text" : "password"} 
                    className="w-full px-4 pr-12 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" 
                    required 
                    value={form.password} 
                    onChange={upd("password")} 
                    placeholder="••••••••"
                  />
                  <button 
                    type="button"
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-emerald-500 transition-colors"
                    onClick={() => setShowPwd(!showPwd)}
                  >
                    <i className={`fas ${showPwd ? "fa-eye" : "fa-eye-slash"}`} />
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Physical Address</label>
                <input type="text" className="w-full px-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50/50" value={form.address} onChange={upd("address")} placeholder="City, State, Country" />
              </div>
            </div>

            <button type="submit" className="w-full py-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-xl shadow-xl shadow-emerald-200 hover:shadow-emerald-300 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-3">
              <i className="fas fa-user-plus" /> 
              Create Account
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-slate-500 font-medium">
              Already have an account?{" "}
              <Link to="/login" className="text-emerald-600 font-bold hover:text-emerald-700 underline underline-offset-4 decoration-2">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
