"use client";

import React, { useState } from "react";
import { PROFILE_DATA } from "@/lib/profile-data";
import { useLanguage } from "@/context/language-context";
import {
  SiGithub,
  SiGitlab,
} from "react-icons/si";
import {
  FaEnvelope,
  FaPhone,
  FaPaperPlane,
  FaArrowUpRightFromSquare,
  FaCheck,
  FaHeart,
  FaLinkedin,
} from "react-icons/fa6";

export function FooterSection() {
  const { t } = useLanguage();
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message || isSending) return;

    setIsSending(true);
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, message }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to dispatch message.");
      }

      setSubmitted(true);
      setEmail("");
      setMessage("");
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to send email. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <footer id="contact" className="relative pt-24 pb-12 px-4 sm:px-8 border-t border-white/[0.08] bg-black/95 backdrop-blur-2xl overflow-hidden">
      {/* 3D Horizon Grid at Footer - 0ms Zero-Cost Hardware Accelerated CSS */}
      <div className="absolute inset-x-0 bottom-0 h-[260px] pointer-events-none opacity-35 z-0 overflow-hidden [perspective:500px]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.2)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.2)_1px,transparent_1px)] bg-[size:3rem_3rem] [transform:rotateX(65deg)] origin-bottom [mask-image:linear-gradient(to_top,#000_25%,transparent_95%)]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Incident Dispatch & Contact Bridge CTA */}
        <div className="rounded-3xl border border-emerald-500/20 bg-linear-to-b from-emerald-950/20 via-black to-black p-8 sm:p-12 mb-16 shadow-2xl relative overflow-hidden">
          <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-4">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{t.footer.badge}</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3">
                {t.footer.title}
              </h3>
              <p className="text-sm text-zinc-300 font-light leading-relaxed max-w-md mb-6">
                {t.footer.subtitle}
              </p>

              <div className="flex flex-wrap gap-3 text-xs font-mono">
                <a
                  href={`mailto:${PROFILE_DATA.personal.socials.email}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all"
                >
                  <FaEnvelope className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{PROFILE_DATA.personal.socials.email}</span>
                </a>
                <a
                  href={`tel:${PROFILE_DATA.personal.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all"
                >
                  <FaPhone className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{PROFILE_DATA.personal.phone}</span>
                </a>
                <a
                  href={PROFILE_DATA.personal.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all"
                >
                  <FaLinkedin className="h-3.5 w-3.5 text-[#0A66C2]" />
                  <span>LinkedIn</span>
                  <FaArrowUpRightFromSquare className="h-2.5 w-2.5" />
                </a>
              </div>
            </div>

            {/* Quick Dispatch Form */}
            <form onSubmit={handleSubmit} className="space-y-3 bg-black/60 p-6 rounded-2xl border border-white/10">
              <div className="text-xs font-mono text-zinc-400 mb-2 flex items-center justify-between">
                <span>[{t.footer.badge}]</span>
                <span className="text-emerald-400">READY</span>
              </div>

              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.footer.senderEmail}
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-mono placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 transition-colors"
                />
              </div>

              <div>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.footer.message}
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-mono placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 transition-colors resize-none"
                />
              </div>

              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/30 text-red-400 text-xs font-mono">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isSending}
                className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer shadow-lg ${
                  submitted
                    ? "bg-emerald-400 text-black shadow-emerald-500/20"
                    : isSending
                      ? "bg-emerald-600/50 text-white cursor-wait"
                      : "bg-emerald-500 hover:bg-emerald-400 text-black shadow-emerald-500/20"
                }`}
              >
                {isSending ? (
                  <>
                    <span className="h-3.5 w-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>{t.footer.sending}</span>
                  </>
                ) : submitted ? (
                  <>
                    <FaCheck className="h-3.5 w-3.5" />
                    <span>{t.footer.successMsg}</span>
                  </>
                ) : (
                  <>
                    <FaPaperPlane className="h-3.5 w-3.5" />
                    <span>{t.footer.submit}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar Coordinates & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-white/[0.08] text-xs font-mono text-zinc-400">
          <div className="flex items-center gap-3">
            <span className="font-bold text-white">
              {PROFILE_DATA.personal.name}
            </span>
            <span className="text-zinc-600">•</span>
            <span>{PROFILE_DATA.personal.title}</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={PROFILE_DATA.personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <SiGithub className="h-4 w-4" />
            </a>
            <a
              href={PROFILE_DATA.personal.socials.gitlab}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="GitLab"
            >
              <SiGitlab className="h-4 w-4 text-[#FC6D26]" />
            </a>
            <a
              href={PROFILE_DATA.personal.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="h-4 w-4 text-[#0A66C2]" />
            </a>
          </div>

          <div className="text-[11px] text-zinc-400 flex items-center gap-1">
            <span>Designed & Engineered with</span>
            <FaHeart className="h-3 w-3 text-red-500 inline" />
            <span>by Andy Anh © 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
