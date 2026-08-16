"use client";
import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";

const PROJECT_TYPES = [
  "Website", "Web Application", "SaaS Product", "AI Solution",
  "Dashboard", "E-Commerce", "Business Software", "Automation", "Not Sure Yet",
];

export default function QuoteForm() {
  const [form, setForm] = useState({ name: "", email: "", company: "", type: "Website", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Wire this up to your email/CRM endpoint — this is a front-end-only demo.
    setSubmitted(true);
  };

  return (
    <section id="quote" className="py-24 md:py-32 bg-ink text-white">
      <div className="max-w-[1320px] mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-[.9fr_1.1fr] gap-12 items-start">
        <Reveal>
          <div className="eyebrow">Get a Quote</div>
          <h2 className="font-display font-semibold text-[30px] md:text-[52px] leading-tight mt-2">
            TELL US WHAT<br />YOU&apos;RE BUILDING.
          </h2>
          <p className="mt-4 text-sm text-white/60 max-w-sm leading-relaxed">
            Share a few details about the project and we&apos;ll come back with a
            scoped quote — no pricing guesswork, no obligation.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-10 border border-violet-light rounded-2xl bg-violet/10 text-center"
              >
                <div className="font-display text-xl font-semibold">Request received.</div>
                <p className="mt-2.5 text-sm text-white/70">
                  We&apos;ll be in touch shortly with next steps and a scoped quote.
                </p>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 1 }}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Name">
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-3.5 rounded-lg border border-white/12 bg-white/5 text-white text-sm focus:outline-none focus:border-violet-light focus:bg-white/[.09] transition-colors"
                    />
                  </Field>
                  <Field label="Email">
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3.5 rounded-lg border border-white/12 bg-white/5 text-white text-sm focus:outline-none focus:border-violet-light focus:bg-white/[.09] transition-colors"
                    />
                  </Field>
                </div>
                <Field label="Company">
                  <input
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Company name"
                    className="w-full px-4 py-3.5 rounded-lg border border-white/12 bg-white/5 text-white text-sm focus:outline-none focus:border-violet-light focus:bg-white/[.09] transition-colors"
                  />
                </Field>
                <Field label="Project Type">
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-lg border border-white/12 bg-white/5 text-white text-sm focus:outline-none focus:border-violet-light transition-colors"
                  >
                    {PROJECT_TYPES.map((o) => (
                      <option key={o} value={o} className="text-ink">
                        {o}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Tell us about the project">
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="What are you building, and what does success look like?"
                    className="w-full px-4 py-3.5 rounded-lg border border-white/12 bg-white/5 text-white text-sm min-h-[90px] resize-y focus:outline-none focus:border-violet-light focus:bg-white/[.09] transition-colors"
                  />
                </Field>
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full mt-2 bg-violet hover:bg-violet-deep text-white py-4 rounded-full text-[13px] font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  Request a Quote →
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <label className="block text-xs font-semibold tracking-wide mb-2 opacity-70">{label}</label>
      {children}
    </div>
  );
}
