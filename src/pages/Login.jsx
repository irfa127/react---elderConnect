
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) { setError("Please fill in all fields."); return; }
    if (!email.includes("@") || !email.includes(".")) { setError("Please enter a valid email."); return; }
    try {
      const { response, data } = await loginUser(email, password);
      if (response.ok) {
        login(data.access_token, data.user);
        const role = data.user.role;
        if (role === "patient") navigate("/patient/dashboard");
        else if (role === "nurse") navigate("/nurse/dashboard");
        else if (role === "oah_manager") navigate("/oah/dashboard");
      } else {
        setError(data.detail || "Login failed.");
      }
    } catch (err) { setError(err.message); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-emerald-100 via-slate-50 to-emerald-50 p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 text-3xl font-black text-emerald-600 mb-4 transition-transform hover:scale-105">
            <div className="bg-emerald-100 p-3 rounded-2xl shadow-sm border border-emerald-200">
              <i className="fas fa-heart-pulse text-emerald-600" />
            </div>
            <span>Elder<span className="text-slate-900">Connect</span></span>
          </Link>
        </div>
        
        <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-10 shadow-2xl border border-white shadow-emerald-200/50 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-400 to-teal-500"></div>
          
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h1>
            <p className="text-slate-500 font-medium">Sign in to your account</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-bold flex items-center gap-3 animate-shake">
              <i className="fas fa-circle-exclamation text-lg" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <i className="fas fa-envelope text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
                </div>
                <input 
                  type="email" 
                  className="w-full pl-11 pr-4 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50 focus:bg-white" 
                  placeholder="your.email@example.com" 
                  required 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <i className="fas fa-lock text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
                </div>
                <input 
                  type={showPwd ? "text" : "password"} 
                  className="w-full pl-11 pr-12 py-4 rounded-2xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all font-medium text-slate-900 bg-slate-50 focus:bg-white" 
                  placeholder="••••••••" 
                  required 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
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

            <div className="flex items-center justify-end">
              <a href="#" className="text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors">Forgot Password?</a>
            </div>

            <button type="submit" className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-lg shadow-xl shadow-emerald-200 hover:shadow-emerald-300 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3">
              <i className="fas fa-sign-in-alt" /> 
              Sign In
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-slate-500 font-medium">
              Don't have an account?{" "}
              <Link to="/signup" className="text-emerald-600 font-bold hover:text-emerald-700 underline underline-offset-4 decoration-2">Sign Up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
