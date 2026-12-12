import { projects } from "../../data/data";

export default function Projects() {
  return (
    <section id="projects" className="bg-[#050f18] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-cyan-500 text-sm tracking-widest">03.</span>
          <h2 className="font-mono text-3xl font-bold text-white">Projects</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-cyan-900/60 to-transparent" />
        </div>

        {/* Project cards — fixed 3-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className="group relative bg-[#0a1a26] border border-cyan-900/30 rounded-xl overflow-hidden hover:border-cyan-500/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,200,255,0.07)] flex flex-col"
            >
              {/* Top accent bar */}
              <div className="h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Card body */}
              <div className="p-5 flex flex-col flex-1">
                {/* Header row */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-900/40 flex items-center justify-center text-xl">
                      {project.icon}
                    </div>
                    <span className="font-mono text-xs text-slate-600 group-hover:text-slate-500 transition-colors">
                      0{i + 1}
                    </span>
                  </div>
                  {/* GitHub icon placeholder */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg className="w-4 h-4 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                </div>

                <h3 className="text-white font-bold text-base mb-2 leading-snug group-hover:text-cyan-200 transition-colors">
                  {project.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-cyan-900/20">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs text-cyan-400/80 bg-cyan-950/40 border border-cyan-900/40 px-2 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom glow on hover */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-cyan-500/4 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: "5+", label: "Internships", icon: "💼" },
            { value: "3+", label: "Projects Built", icon: "🚀" },
            { value: "7+", label: "Certifications", icon: "🏆" },
            { value: "2+", label: "Years Experience", icon: "⚡" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-[#0a1a26] border border-cyan-900/30 rounded-xl p-5 text-center hover:border-cyan-700/40 hover:bg-[#0c1e2e] transition-all duration-300 group"
            >
              <p className="text-2xl mb-1">{stat.icon}</p>
              <p className="font-mono text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-1">
                {stat.value}
              </p>
              <p className="font-mono text-xs text-slate-500 uppercase tracking-widest">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
