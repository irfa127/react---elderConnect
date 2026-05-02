import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const handleSubmit = (e) => { 
    e.preventDefault(); 
    alert("Thank you! We'll get back to you soon."); 
    setForm({ name: "", email: "", subject: "", message: "" }); 
  };
  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="py-24 bg-gradient-to-b from-emerald-50 to-slate-50">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-extrabold text-slate-900 mb-6">Contact Our Team</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Have questions? We're here to help you provide the best care for your loved ones.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-12">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold text-slate-900">Get in Touch</h2>
                <p className="text-lg text-slate-600 leading-relaxed">Our support team is available 8AM-8PM EST, Mon-Fri.</p>
              </div>
              
              <div className="space-y-6">
                {[
                  { icon: "fa-phone", t: "Call Us", i: "+1 (555) 123-4567" },
                  { icon: "fa-envelope", t: "Email Us", i: "support@elderconnect.com" },
                  { icon: "fa-location-dot", t: "Our Office", i: "123 Health Ave, Medical City" }
                ].map((x) => (
                  <div className="card-premium flex items-center gap-6" key={x.t}>
                    <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <i className={`fas ${x.icon} text-xl text-emerald-600`} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900">{x.t}</h4>
                      <p className="text-slate-600">{x.i}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-emerald-50 rounded-3xl -z-10 translate-x-4 translate-y-4 blur-sm"></div>
              <div className="bg-white rounded-3xl p-10 shadow-2xl border border-slate-100">
                <h3 className="text-2xl font-bold text-slate-900 mb-8">Send us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                      required 
                      value={form.name} 
                      onChange={upd("name")} 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Email</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                      required 
                      value={form.email} 
                      onChange={upd("email")} 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Subject</label>
                    <input 
                      type="text" 
                      placeholder="How can we help?" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
                      required 
                      value={form.subject} 
                      onChange={upd("subject")} 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Message</label>
                    <textarea 
                      rows="4" 
                      placeholder="Write your message..." 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all resize-none"
                      required 
                      value={form.message} 
                      onChange={upd("message")} 
                    />
                  </div>
                  <button type="submit" className="btn-primary-gradient w-full py-4 text-lg">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
