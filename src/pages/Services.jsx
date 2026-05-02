import { Link } from "react-router-dom";

export default function Services() {
  return (
    <div className="bg-slate-50 min-h-screen">

      <section className="py-24 bg-gradient-to-b from-emerald-50 to-slate-50">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-extrabold text-slate-900 mb-6">Our Comprehensive Services</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Tailored healthcare and lifestyle solutions designed specifically for the unique needs of seniors.
          </p>
        </div>
      </section>

      {/* Nurse Booking */}
      <section className="py-24 bg-white" id="nurse-booking">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <i className="fas fa-user-nurse text-2xl text-emerald-600"></i>
              </div>
              <h2 className="text-4xl font-bold text-slate-900 leading-tight">Professional <span className="text-emerald-600">Nurse Booking</span></h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Get access to a network of certified nurses for at-home medical care, wound dressing, medicine administration, and health monitoring.
              </p>
              <ul className="space-y-4">
                {[
                  "24/7 At-home nursing",
                  "Post-operative care",
                  "Specialized geriatric care"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-slate-700 font-medium">
                    <i className="fas fa-check-circle text-emerald-500"></i>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <Link to="/signup" className="btn-primary-gradient px-10">
                  Book a Nurse
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-100 rounded-3xl -z-10 translate-x-4 translate-y-4"></div>
              <img
                src="https://media.istockphoto.com/id/166042104/photo/blood-pressure-test.webp?a=1&b=1&s=612x612&w=0&k=20&c=6f4CB5jlefrx8_0gSyVzOJEFbyYp4PSqbnOf6M8I8oQ="
                alt="Nurse helping elder"
                className="rounded-3xl shadow-xl w-full object-cover aspect-video lg:aspect-auto h-[400px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Senior Living */}
      <section className="py-24 bg-slate-50" id="senior-living">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute inset-0 bg-emerald-100 rounded-3xl -z-10 -translate-x-4 translate-y-4"></div>
              <img
                src="https://media.istockphoto.com/id/1492534929/photo/family-members-playing-cricket-in-the-back-yard.webp?a=1&b=1&s=612x612&w=0&k=20&c=D5Krrr0b4SYC29DTHjvxvl-_o0mZrBGrxbXk0o7pLGM="
                alt="Senior living community"
                className="rounded-3xl shadow-xl w-full object-cover aspect-video lg:aspect-auto h-[400px]"
              />
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <i className="fas fa-house-chimney-medical text-2xl text-emerald-600"></i>
              </div>
              <h2 className="text-4xl font-bold text-slate-900 leading-tight">Senior Living <span className="text-emerald-600">Communities</span></h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Explore a curated directory of high-quality old age homes, assisted living facilities, and retirement villas designed for a premium lifestyle.
              </p>
              <div className="grid grid-cols-1 gap-4">
                {[
                  { icon: "fa-search-location", title: "Verified Locations", desc: "Only the best communities are listed." },
                  { icon: "fa-tags", title: "Transparent Pricing", desc: "No hidden fees. Book at best prices." }
                ].map((item) => (
                  <div key={item.title} className="card-premium flex items-center gap-6 py-4">
                    <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <i className={`fas ${item.icon} text-emerald-600`}></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{item.title}</h4>
                      <p className="text-sm text-slate-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-4">
                <Link to="/signup" className="btn-outline-premium px-10">
                  Browse Directory
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Tracking */}
      <section className="py-24 bg-white" id="medical-tracking">
        <div className="container-custom text-center">
          <div className="max-w-3xl mx-auto mb-16 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-file-medical text-3xl text-emerald-600"></i>
            </div>
            <h2 className="text-4xl font-bold text-slate-900">Medical Report Tracking</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              A secure digital vault for all your medical history. Share reports instantly with doctors and caregivers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "fa-cloud-arrow-up", title: "Easy Upload", desc: "Simply scan or photograph reports to upload them to your profile." },
              { icon: "fa-chart-line", title: "Health Analytics", desc: "Track vitals and see health trends over time with visual charts." },
              { icon: "fa-share-nodes", title: "Quick Share", desc: "Generate secure temporary links to share reports with specialists." },
            ].map((item) => (
              <div className="card-premium text-center" key={item.title}>
                <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center mb-6 mx-auto">
                  <i className={`fas ${item.icon} text-xl text-emerald-600`}></i>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-16">
            <Link to="/signup" className="btn-primary-gradient px-12 py-4 text-lg">
              Start Tracking Now
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
