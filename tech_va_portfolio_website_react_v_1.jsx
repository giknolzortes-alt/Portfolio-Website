export default function PortfolioWebsite() {
  const services = [
    'IT Troubleshooting',
    'Technical Support',
    'Email & Chat Support',
    'Data Entry & Research',
    'CRM / Admin Tasks',
    'Presentation & Canva Design'
  ];

  const projects = [
    {
      title: 'IT Support Case Study',
      desc: 'A sample workflow showing how I resolve login, WiFi, and software issues quickly and professionally.'
    },
    {
      title: 'VA Task Dashboard',
      desc: 'A clean productivity tracker for schedules, client tasks, deadlines, and progress monitoring.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400 mb-4">Tech Virtual Assistant • IT Support Specialist</p>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-5">
              Building Reliable <span className="text-slate-300">Tech Solutions</span>
            </h1>
            <p className="text-lg text-slate-300 leading-8 mb-8">
              I help businesses stay organized, supported, and efficient through troubleshooting, system support, and professional virtual assistance.
            </p>
            <div className="flex gap-4">
              <button className="px-6 py-3 rounded-2xl bg-white text-slate-950 font-semibold shadow-lg">Hire Me</button>
              <button className="px-6 py-3 rounded-2xl border border-slate-700">View Portfolio</button>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-80 h-80 rounded-[2rem] bg-slate-900 border border-slate-800 shadow-2xl flex items-center justify-center text-slate-500 text-center p-6">
              Professional Headshot Here
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-900/60 py-16 border-y border-slate-800">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6">About Me</h2>
          <p className="text-slate-300 text-lg leading-8 max-w-4xl">
            I have a strong background in Information Technology, with proven expertise in troubleshooting, technical support, and quickly adapting to modern digital tools and systems. I am committed to delivering reliable solutions with professionalism and efficiency.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8">Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service} className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl hover:scale-105 transition-transform">
              <h3 className="font-semibold text-lg">{service}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-900/60 py-16 border-y border-slate-800">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-8">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <div key={project.title} className="p-6 rounded-3xl bg-slate-950 border border-slate-800 shadow-xl">
                <h3 className="font-semibold text-xl mb-2">{project.title}</h3>
                <p className="text-slate-300">{project.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="rounded-3xl bg-white text-slate-950 p-8 shadow-2xl">
          <h2 className="text-3xl font-bold mb-4">Let’s Work Together</h2>
          <p className="mb-6 text-slate-700">Ready to support your business with reliable tech solutions and virtual assistance.</p>
          <div className="grid md:grid-cols-2 gap-4">
            <input className="p-4 rounded-2xl border" placeholder="Your Name" />
            <input className="p-4 rounded-2xl border" placeholder="Your Email" />
            <textarea className="p-4 rounded-2xl border md:col-span-2 min-h-32" placeholder="Tell me about your project" />
            <button className="px-6 py-3 rounded-2xl bg-slate-950 text-white font-semibold md:w-fit">Send Message</button>
          </div>
        </div>
      </section>
    </div>
  )
}
