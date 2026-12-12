"use client";
import { useState } from "react";
import { personalInfo } from "../../data/data";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  const contactLinks = [
    {
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      color: "from-cyan-500/20 to-cyan-900/10 border-cyan-700/30 hover:border-cyan-500/50",
      iconColor: "text-cyan-400",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/prasath",
      href: personalInfo.linkedin,
      color: "from-blue-500/20 to-blue-900/10 border-blue-700/30 hover:border-blue-500/50",
      iconColor: "text-blue-400",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      label: "GitHub",
      value: "github.com/prasath",
      href: personalInfo.github,
      color: "from-slate-500/20 to-slate-900/10 border-slate-700/30 hover:border-slate-500/50",
      iconColor: "text-slate-300",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
    },
    {
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      color: "from-teal-500/20 to-teal-900/10 border-teal-700/30 hover:border-teal-500/50",
      iconColor: "text-teal-400",
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" className="bg-[#030d14] py-24 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyan-500/3 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-cyan-500 text-sm tracking-widest">04.</span>
          <h2 className="font-mono text-3xl font-bold text-white">Contact</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-cyan-900/60 to-transparent" />
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Left: Info */}
          <div className="flex flex-col justify-between">
            <div>
              <h3 className="text-white text-2xl font-bold mb-3 leading-tight">
                Let&apos;s build something{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                  extraordinary
                </span>
              </h3>
              <p className="text-slate-400 leading-relaxed mb-8 text-sm">
                I&apos;m currently open to new opportunities — internships, freelance projects, or full-time
                roles. Whether you have a project in mind or just want to connect, drop me a message.
              </p>

              {/* Contact cards grid */}
              <div className="grid grid-cols-2 gap-3">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex flex-col gap-2 p-4 bg-gradient-to-br ${link.color} border rounded-xl transition-all duration-300 group`}
                  >
                    <span className={`${link.iconColor} transition-transform group-hover:scale-110 duration-300`}>
                      {link.icon}
                    </span>
                    <div>
                      <p className="font-mono text-xs text-slate-500 uppercase tracking-widest mb-0.5">
                        {link.label}
                      </p>
                      <p className="text-slate-300 text-xs font-mono truncate group-hover:text-white transition-colors">
                        {link.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <div className="mt-8 flex items-center gap-3 px-4 py-3 bg-green-500/5 border border-green-500/20 rounded-xl">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <p className="font-mono text-xs text-green-400">Available for new opportunities</p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-[#0a1a26] border border-cyan-900/30 rounded-2xl p-7 relative overflow-hidden">
            {/* Corner accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-500/5 to-transparent rounded-bl-full" />

            {status === "sent" ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/40 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(0,200,255,0.15)]">
                  <svg className="w-8 h-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="text-white font-bold text-xl mb-2">Message Sent!</h4>
                <p className="text-slate-400 text-sm">I&apos;ll get back to you soon.</p>
              </div>
            ) : (
              <div className="space-y-5 relative">
                <h4 className="font-mono text-cyan-400 text-xs tracking-widest uppercase mb-5">
                  Send a Message
                </h4>

                {[
                  { id: "name", label: "Your Name", type: "text", placeholder: "John Doe" },
                  { id: "email", label: "Email Address", type: "email", placeholder: "john@email.com" },
                ].map((field) => (
                  <div key={field.id}>
                    <label className="font-mono text-xs text-slate-500 tracking-widest uppercase block mb-1.5">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      name={field.id}
                      value={form[field.id as keyof typeof form]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      className="w-full bg-[#030d14] border border-cyan-900/40 rounded-lg px-4 py-2.5 text-slate-300 text-sm font-mono placeholder:text-slate-700 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all"
                    />
                  </div>
                ))}

                <div>
                  <label className="font-mono text-xs text-slate-500 tracking-widest uppercase block mb-1.5">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell me about your project..."
                    className="w-full bg-[#030d14] border border-cyan-900/40 rounded-lg px-4 py-2.5 text-slate-300 text-sm font-mono placeholder:text-slate-700 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/20 transition-all resize-none"
                  />
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={status === "sending"}
                  className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-[#030d14] font-mono font-bold text-sm tracking-wider rounded-lg hover:from-cyan-400 hover:to-blue-400 hover:shadow-[0_0_20px_rgba(0,200,255,0.25)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {status === "sending" ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
