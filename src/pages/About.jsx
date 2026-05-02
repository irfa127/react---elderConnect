

export default function About() {
  return (
    <div className="bg-slate-50 min-h-screen">

      <section className="py-24 bg-gradient-to-b from-emerald-50 to-slate-50">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-extrabold text-slate-900 mb-6">About ElderConnect</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Empowering seniors to live dignified, healthy, and happy lives through technology-driven care solutions.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-emerald-100 rounded-3xl -z-10 rotate-3"></div>
              <img
                src="https://images.unsplash.com/photo-1614367936673-51c6daef6af9?q=80&w=774&auto=format&fit=crop"
                alt="Massaging senior hand"
                className="rounded-3xl shadow-2xl w-full object-cover aspect-square lg:aspect-auto h-[500px]"
              />
            </div>
            <div className="space-y-8">
              <div className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm uppercase tracking-wider">
                Our Story
              </div>
              <h2 className="text-4xl font-bold text-slate-900 leading-tight">Bridging the Gap in <span className="text-emerald-600">Senior Care</span></h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                ElderConnect was born out of a simple observation: the elderly in our community often struggle to find reliable, professional care that respects their independence. We set out to create a platform that simplifies this process for families.
              </p>
              
              <div className="space-y-6">
                <div className="card-premium border-l-4 border-emerald-500">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                      <i className="fas fa-bullseye text-emerald-600"></i>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">Our Mission</h4>
                      <p className="text-slate-600">To provide accessible, high-quality healthcare and community living solutions for seniors, ensuring peace of mind for their families.</p>
                    </div>
                  </div>
                </div>
                
                <div className="card-premium border-l-4 border-emerald-500">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                      <i className="fas fa-eye text-emerald-600"></i>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">Our Vision</h4>
                      <p className="text-slate-600">To become the world's most trusted partner in senior healthcare, fostering a world where aging is celebrated and supported.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Choose ElderConnect?</h2>
            <p className="text-lg text-slate-600">We set the gold standard in elderly care with our dedicated focus on safety and empathy.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "fa-user-check", title: "Vetted Professionals", desc: "Every nurse and caregiver undergoes rigorous background check and certification verification." },
              { icon: "fa-clock", title: "24/7 Availability", desc: "We understand care needs don't follow a schedule. Our services are available round the clock." },
              { icon: "fa-shield-halved", title: "Data Security", desc: "Your medical reports and personal information are protected with industry-standard encryption." },
            ].map((item) => (
              <div className="card-premium text-center" key={item.title}>
                <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center mb-6 mx-auto">
                  <i className={`fas ${item.icon} text-2xl text-emerald-600`}></i>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
