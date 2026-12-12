import { personalInfo, education, experiences, certifications } from "../../data/data";

export default function About() {
  return (
    <section id="about" className="bg-[#050f18] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-cyan-500 text-sm tracking-widest">01.</span>
          <h2 className="font-mono text-3xl font-bold text-white">About Me</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-cyan-900/60 to-transparent" />
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left: Bio */}
          <div>
            {/* Avatar placeholder */}
            <div className="relative w-40 h-40 mb-8">
              <div className="w-full h-full rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 flex items-center justify-center">
                <span className="font-mono text-5xl font-black text-cyan-400">
                  {personalInfo.name[0]}
                </span>
              </div>
              <div className="absolute -inset-1 rounded-xl border border-cyan-500/10 -z-10" />
              <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-cyan-500 rounded-full" />
            </div>

            <p className="text-slate-300 leading-relaxed mb-4">
              I&apos;m a passionate Full Stack Developer and MCA student at{" "}
              <span className="text-cyan-400">SRM Institute of Science and Technology</span>, building
              scalable web applications and AI-powered systems.
            </p>
            <p className="text-slate-400 leading-relaxed mb-6">
              With experience across internships in web and app development, I bring a holistic
              understanding of the development lifecycle — from UI/UX design to cloud deployment.
            </p>

            <div className="grid grid-cols-2 gap-4 font-mono text-sm">
              {[
                { label: "Location", value: personalInfo.location },
                { label: "Email", value: personalInfo.email.split("@")[0] + "@..." },
                { label: "Degree", value: "MCA (In Progress)" },
                { label: "Status", value: "Open to Work ✓" },
              ].map((item) => (
                <div key={item.label} className="bg-[#0a1a26] border border-cyan-900/30 rounded p-3">
                  <p className="text-cyan-600 text-xs mb-1">{item.label}</p>
                  <p className="text-slate-300 text-xs truncate">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Education + Certs */}
          <div className="space-y-8">
            {/* Education */}
            <div>
              <h3 className="font-mono text-cyan-400 text-sm tracking-widest mb-4 uppercase">
                Education
              </h3>
              <div className="space-y-3">
                {education.slice(0, 2).map((edu, i) => (
                  <div
                    key={i}
                    className="bg-[#0a1a26] border border-cyan-900/30 rounded-lg p-4 hover:border-cyan-700/50 transition-colors"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <p className="text-white font-semibold text-sm">{edu.degree}</p>
                        <p className="text-slate-500 text-xs mt-1">{edu.institution}</p>
                      </div>
                      <span className="shrink-0 text-cyan-400 font-mono text-xs bg-cyan-500/10 px-2 py-1 rounded">
                        {edu.cgpa}
                      </span>
                    </div>
                    <p className="text-slate-600 text-xs mt-2 font-mono">{edu.period}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="font-mono text-cyan-400 text-sm tracking-widest mb-4 uppercase">
                Certifications
              </h3>
              <div className="flex flex-wrap gap-2">
                {certifications.map((cert, i) => (
                  <span
                    key={i}
                    className="text-xs font-mono px-3 py-1.5 rounded-full border border-cyan-800/50 text-slate-400 bg-cyan-950/20 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="mt-20">
          <h3 className="font-mono text-cyan-400 text-sm tracking-widest mb-8 uppercase">
            Experience Timeline
          </h3>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/40 via-cyan-900/30 to-transparent -translate-x-1/2" />

            <div className="space-y-10">
              {experiences.map((exp, i) => (
                <div
                  key={i}
                  className={`relative flex gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Dot */}
                  <div className="absolute left-0 md:left-1/2 top-4 w-3 h-3 rounded-full bg-cyan-500 border-2 border-[#050f18] -translate-x-1/2 z-10 shadow-[0_0_10px_rgba(0,200,255,0.6)]" />

                  {/* Card */}
                  <div
                    className={`ml-6 md:ml-0 md:w-[calc(50%-2rem)] bg-[#0a1a26] border border-cyan-900/30 rounded-xl p-5 hover:border-cyan-700/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,200,255,0.05)]`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-white font-semibold">{exp.role}</p>
                        <p className="text-cyan-400 text-sm font-mono">{exp.company}</p>
                      </div>
                      <span className="text-slate-500 text-xs font-mono shrink-0 ml-2">{exp.period}</span>
                    </div>
                    <ul className="space-y-1 mt-3">
                      {exp.points.map((pt, j) => (
                        <li key={j} className="text-slate-400 text-xs flex gap-2">
                          <span className="text-cyan-600 mt-0.5">▸</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
