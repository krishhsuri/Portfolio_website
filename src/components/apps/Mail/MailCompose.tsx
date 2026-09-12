"use client";

import React, { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { PORTFOLIO_OWNER } from "@/data/portfolioData";

export default function MailCompose() {
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Create mailto link
    const mailtoUrl = `mailto:${PORTFOLIO_OWNER.email}?subject=${encodeURIComponent(
      subject || "Inquiry from Portfolio"
    )}&body=${encodeURIComponent(
      `From: ${senderEmail || "A Recruiter / Engineering Leader"}\n\n${message}`
    )}`;

    window.location.href = mailtoUrl;
    setSentSuccess(true);
    setTimeout(() => setSentSuccess(false), 5000);
  };

  return (
    <div className="flex flex-col h-full w-full bg-slate-900/90 select-text text-xs text-slate-200">
      {/* Mail Toolbar */}
      <div className="h-10 border-b border-white/10 px-4 flex items-center justify-between select-none bg-slate-950/40">
        <span className="font-semibold text-white flex items-center gap-1.5">
          <span>✉️</span>
          <span>New Message</span>
        </span>

        <button
          onClick={handleSend}
          className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs flex items-center gap-1.5 transition-colors shadow"
        >
          <Send size={12} />
          <span>Send</span>
        </button>
      </div>

      {sentSuccess && (
        <div className="bg-emerald-500/20 border-b border-emerald-500/40 px-4 py-2 text-emerald-300 flex items-center gap-2 text-xs">
          <CheckCircle2 size={14} />
          <span>Mail client opened with your pre-filled message!</span>
        </div>
      )}

      {/* Form Fields */}
      <form onSubmit={handleSend} className="flex-1 flex flex-col p-4 space-y-3 overflow-y-auto">
        {/* To field (Fixed) */}
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <span className="text-slate-400 font-medium w-14 shrink-0">To:</span>
          <span className="px-2 py-0.5 rounded-md bg-blue-500/20 text-blue-300 font-mono text-xs border border-blue-500/30">
            {PORTFOLIO_OWNER.email}
          </span>
        </div>

        {/* From field */}
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <label htmlFor="sender-email-input" className="text-slate-400 font-medium w-14 shrink-0">From:</label>
          <input
            id="sender-email-input"
            type="email"
            placeholder="your.email@company.com"
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
            className="flex-1 bg-transparent text-white focus:outline-none placeholder-slate-500 text-xs"
          />
        </div>

        {/* Subject field */}
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <label htmlFor="email-subject-input" className="text-slate-400 font-medium w-14 shrink-0">Subject:</label>
          <input
            id="email-subject-input"
            type="text"
            placeholder="Engineering Opportunity / Project Inquiry"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="flex-1 bg-transparent text-white focus:outline-none placeholder-slate-500 text-xs"
          />
        </div>

        {/* Message Body */}
        <div className="flex-1 flex flex-col pt-1">
          <textarea
            placeholder="Hi Krish, I reviewed your work on Matchbook and ATRISI..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 w-full bg-transparent text-white focus:outline-none placeholder-slate-500 resize-none text-xs leading-relaxed"
          />
        </div>
      </form>
    </div>
  );
}
