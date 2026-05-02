import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-height-screen bg-slate-50">
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-emerald-50/50 to-transparent -z-10"></div>
        <div className="container-custom relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Trusted by 5000+ Families
              </div>
              <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-slate-900">
                Dedicated Care for Your <span className="text-emerald-600">Loved Ones</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Ensuring comfort, safety, and health for seniors through
                professional nursing, medical tracking, and premium living
                communities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/services" className="btn-primary-gradient text-lg px-10 py-4">
                  Explore Services
                </Link>
                <Link to="/contact" className="btn-outline-premium text-lg px-10 py-4">
                  Consult Now
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-emerald-200/30 rounded-3xl blur-3xl -z-10 animate-pulse"></div>
              <video
                width="100%"
                autoPlay
                loop
                muted
                playsInline
                className="rounded-3xl shadow-2xl object-cover aspect-[4/3] border-4 border-white"
              >
                <source src="/assets/ElderConnect_Book_a_Nurse_Video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1 relative">
              <video
                width="100%"
                autoPlay
                loop
                muted
                playsInline
                className="rounded-3xl shadow-xl object-cover aspect-[4/3]"
              >
                <source src="/assets/ElderConnect_Healthcare_Advertisement_Video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <h2 className="text-4xl font-bold text-slate-900">
                Compassionate Care at Your <span className="text-emerald-600">Fingertips</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Founded on the principles of dignity and health, ElderConnect
                bridges the gap between seniors and professional healthcare
                services. We believe every elder deserves personalized attention
                and a vibrant community.
              </p>
              <div className="pt-4">
                <Link to="/about" className="btn-outline-premium inline-flex">
                  Learn More About Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

   
      <section className="py-24 bg-slate-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Core Features</h2>
            <p className="text-lg text-slate-600">Designed specifically for the needs of the elderly and their families.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "fa-user-nurse", title: "Nurse Booking", desc: "Connect with certified and vetted nursing professionals for at-home care and medical assistance." },
              { icon: "fa-house-chimney-medical", title: "Senior Living", desc: "Discover and book premium old age homes and assisted living communities near you." },
              { icon: "fa-file-medical", title: "Medical Tracking", desc: "Securely store and track medical reports, prescriptions, and appointments in one place." },
            ].map((feature, idx) => (
              <div key={idx} className="card-premium group">
                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors duration-300">
                  <i className={`fas ${feature.icon} text-2xl text-emerald-600 group-hover:text-white transition-colors duration-300`}></i>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-lg text-slate-600">Simple steps to get the best care for your elders.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { num: "01", title: "Create Account", desc: "Register as a family member or patient to access our features." },
              { num: "02", title: "Select Service", desc: "Choose between home nursing, senior living, or medical tracking." },
              { num: "03", title: "Book & Monitor", desc: "Confirm your booking and stay updated on health progress through our dashboard." },
            ].map((step) => (
              <div className="relative p-8 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow" key={step.num}>
                <div className="text-5xl font-black text-emerald-50 mb-4 absolute top-4 right-8 select-none">
                  {step.num}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3 relative z-10">{step.title}</h4>
                <p className="text-slate-600 relative z-10">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

     
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Voices of Trust</h2>
            <p className="text-lg text-slate-400">See what families say about our compassionate services.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { 
                text: "ElderConnect made it so easy to find a reliable nurse for my father. The peace of mind is invaluable.",
                author: "Sarah Jenkins",
                role: "Family Caretaker"
              },
              { 
                text: "The medical report tracking feature saved us during an emergency. All history was right there for the doctor.",
                author: "Robert Chen",
                role: "Daughter's Guardian"
              }
            ].map((t, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-slate-800/50 border border-slate-700 backdrop-blur-sm relative">
                <i className="fas fa-quote-left text-4xl text-emerald-500/20 absolute top-8 left-8"></i>
                <p className="text-xl italic leading-relaxed mb-8 relative z-10">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center font-bold text-slate-900">
                    {t.author[0]}
                  </div>
                  <div>
                    <h5 className="font-bold text-white">{t.author}</h5>
                    <p className="text-sm text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-24 bg-emerald-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container-custom relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to provide the best for your loved ones?</h2>
          <p className="text-xl text-emerald-50 mb-10 max-w-2xl mx-auto">
            Join thousands of families trusting ElderConnect for professional elder care.
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center justify-center px-10 py-4 rounded-xl bg-white text-emerald-600 font-bold text-lg hover:bg-emerald-50 transition-colors shadow-xl"
          >
            Get Started Today
          </Link>
        </div>
      </section>

    </div>
  );
}
