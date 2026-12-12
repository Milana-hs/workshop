import { personalInfo, navLinks } from "../../data/data";

export default function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    {
      href: personalInfo.github,
      label: "GitHub",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
    },
    {
      href: personalInfo.linkedin,
      label: "LinkedIn",
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      href: `mailto:${personalInfo.email}`,
      label: "Email",
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-[#020a10] relative overflow-hidden">
      {/* Top gradient line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-40 bg-cyan-500/3 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-14 relative">
        {/* Main footer grid */}
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <p className="font-mono text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-3">
              &lt;{personalInfo.name.split(" ")[0]} /&gt;
            </p>
            <p className="text-slate-500 text-sm leading-relaxed mb-5">
              Full Stack Developer & MCA Student based in{" "}
              <span className="text-slate-400">{personalInfo.location}</span>. Building performant
              digital experiences.
            </p>
            {/* Social icons */}
            <div className="flex gap-2.5">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-cyan-500/5 border border-cyan-900/40 flex items-center justify-center text-slate-500 hover:text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/40 hover:shadow-[0_0_12px_rgba(0,200,255,0.1)] transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-xs text-cyan-600 tracking-widest uppercase mb-5 flex items-center gap-2">
              <span className="w-4 h-px bg-cyan-700" />
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
              {navLinks.map((link, idx) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-mono text-sm text-slate-500 hover:text-cyan-400 transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="text-cyan-800 group-hover:text-cyan-600 transition-colors font-bold text-xs">
                      0{idx + 1}.
                    </span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Tech */}
          <div>
            <p className="font-mono text-xs text-cyan-600 tracking-widest uppercase mb-5 flex items-center gap-2">
              <span className="w-4 h-px bg-cyan-700" />
              Get In Touch
            </p>
            <div className="space-y-3 mb-6">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2.5 font-mono text-sm text-slate-500 hover:text-cyan-400 transition-colors group"
              >
                <svg className="w-3.5 h-3.5 text-cyan-800 group-hover:text-cyan-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="truncate">{personalInfo.email}</span>
              </a>
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-2.5 font-mono text-sm text-slate-500 hover:text-cyan-400 transition-colors group"
              >
                <svg className="w-3.5 h-3.5 text-cyan-800 group-hover:text-cyan-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {personalInfo.phone}
              </a>
            </div>

            {/* Tech stack badges */}
            <div className="flex flex-wrap gap-1.5">
              {["Next.js", "TypeScript", "Tailwind CSS"].map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs text-cyan-700 border border-cyan-900/40 px-2.5 py-0.5 rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-cyan-900/20 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-xs text-slate-600">
            © {year}{" "}
            <span className="text-slate-500">{personalInfo.name}</span>. All rights reserved.
          </p>
          <p className="font-mono text-xs text-slate-700 flex items-center gap-1.5">
            Built with
            <span className="text-cyan-900 hover:text-cyan-700 transition-colors cursor-default">Next.js</span>
            <span className="text-slate-700">&</span>
            <span className="text-cyan-900 hover:text-cyan-700 transition-colors cursor-default">Tailwind</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
