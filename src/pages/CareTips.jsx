

const articles = [
  { img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", meta: "Nutrition • June 12, 2026", title: "Healthy Eating Tips for Seniors", desc: "A balanced diet is crucial for maintaining energy and health as we age. Discover the best Superfoods for seniors.", link: "https://www.bannerhealth.com/healthcareblog/advise-me/for-seniors-a-checklist-for-good-health" },
  { img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", meta: "Mental Health • May 28, 2026", title: "Combating Loneliness in Old Age", desc: "Mental well-being is as important as physical health. Learn how community engagement can help seniors stay happy.", link: "https://www.nia.nih.gov/health/loneliness-and-social-isolation/loneliness-and-social-isolation-tips-staying-connected" },
  { img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", meta: "Exercise • May 15, 2026", title: "Gentle Exercises for Mobility", desc: "Staying active doesn't have to be strenuous. These simple exercises improve flexibility and balance.", link: "https://www.womenshealthmag.com/fitness/a40059106/mobility-exercises/" },
  { img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", meta: "Safety • April 20, 2026", title: "Home Safety Checklist for Elders", desc: "Most accidents happen at home. Follow this checklist to ensure every room is safe for your loved ones.", link: "https://agewellcare.in/blogs/elder-care-at-home-best-practices-for-ensuring-comfort-and-safety/" },
  { img: "https://images.unsplash.com/photo-1584447128309-b66b7a4d1b63?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", meta: "Medicine • April 05, 2026", title: "Managing Multiple Medications", desc: "Taking several pills a day can be confusing. Here are expert strategies for medication management.", link: "https://www.hopkinsmedicine.org/health/wellness-and-prevention/help-for-managing-multiple-medications" },
  { img: "https://villagecaregiving.com/wp-content/uploads/2025/05/01-Top-Apps-for-Seniors-1080x600.jpg", meta: "Technology • March 22, 2026", title: "Useful Apps for Seniors in 2026", desc: "Technology can make life easier. We review the top 5 apps designed specifically for senior use.", link: "https://www.storypoint.com/resources/health-wellness/apps-for-seniors/" },
];

export default function CareTips() {
  return (
    <div className="bg-slate-50 min-h-screen font-sans">

      <section className="pt-32 pb-20 bg-white border-b border-slate-100">
        <div className="container-custom text-center">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-black text-emerald-600 bg-emerald-50 rounded-full uppercase tracking-widest">
            Expert Resources
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">
            Elder Care <span className="text-emerald-500 underline decoration-emerald-200 underline-offset-8">Insights</span>
          </h1>
          <p className="text-slate-500 font-medium max-w-2xl mx-auto text-lg leading-relaxed">
            Expert advice and tips on health, nutrition, and mental well-being for the golden years.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {articles.map((a, idx) => (
              <article 
                key={idx} 
                className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
              >
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={a.img} 
                    alt={a.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-[10px] font-black text-slate-700 uppercase tracking-widest shadow-sm">
                    {a.meta.split(" • ")[0]}
                  </div>
                </div>
                <div className="p-8">
                  <div className="text-xs font-bold text-emerald-600 mb-3">{a.meta.split(" • ")[1]}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors line-clamp-2">
                    {a.title}
                  </h3>
                  <p className="text-slate-500 font-medium mb-8 line-clamp-3 text-sm leading-relaxed">
                    {a.desc}
                  </p>
                  <a 
                    href={a.link} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="inline-flex items-center gap-2 text-sm font-black text-emerald-600 group/link"
                  >
                    Read Full Article 
                    <i className="fas fa-arrow-right text-[10px] transition-transform group-hover/link:translate-x-1" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-900 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-500 rounded-full blur-[100px]" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-500 rounded-full blur-[100px]" />
        </div>
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 md:p-16 text-center">
            <div className="w-20 h-20 bg-emerald-500/20 rounded-3xl flex items-center justify-center mx-auto mb-8 text-emerald-400">
              <i className="fas fa-paper-plane text-3xl" />
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Subscribe to Our Care Newsletter</h2>
            <p className="text-slate-400 font-medium text-lg mb-12">
              Get the latest care tips and health news delivered to your inbox weekly.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex-1 bg-white/10 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-slate-500 outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium" 
                required 
              />
              <button type="submit" className="btn-primary-gradient px-8 py-4 whitespace-nowrap">
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
}
