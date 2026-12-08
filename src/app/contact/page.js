"use client";

import { useState } from "react";

export default function ContactPage() {
  const myEmail = "zahraamoh123455@gmail.com";

  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("idle"); 
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(myEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "0bcf5d26-6f14-4b96-86b6-adbbfaf3f295",
          subject: formData.subject
            ? `${formData.subject} — from ${formData.name}`
            : `New Portfolio Message from ${formData.name}`,
          from_name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <main
      dir="ltr"
      className="relative min-h-screen bg-neutral-950 text-gray-200 pt-28 pb-16 px-6 md:px-12 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-45"
        style={{ backgroundImage: "url('/image/bg.jpg')" }}
      />

      <div className="relative z-10 max-w-2xl mx-auto">
        <div className="overflow-hidden rounded-3xl border border-cyan-400/30 bg-neutral-900/85 backdrop-blur-md shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-neutral-950/90 px-6 py-3.5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-xs font-semibold tracking-wider text-cyan-400 uppercase">
                New Message
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <svg
                className="w-3.5 h-3.5 text-cyan-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                />
              </svg>
              <span>Direct Mail</span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-6 py-3.5 bg-neutral-950/40">
              <div className="flex items-center gap-3 overflow-hidden">
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 w-16 shrink-0">
                  To:
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs sm:text-sm font-medium text-cyan-200 truncate">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                  <span className="truncate">{myEmail}</span>
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="shrink-0 flex items-center gap-1.5 rounded-lg border border-white/10 bg-neutral-900 px-3 py-1.5 text-xs font-medium text-gray-300 hover:border-cyan-400/40 hover:text-cyan-300 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <svg
                      className="w-3.5 h-3.5 text-emerald-400"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                    </svg>
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3 border-b border-white/10 px-6 py-3">
              <label
                htmlFor="name"
                className="text-xs font-semibold uppercase tracking-wider text-gray-400 w-16 shrink-0"
              >
                From:
              </label>
              <input
                id="name"
                type="text"
                required
                placeholder="Your full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-3 border-b border-white/10 px-6 py-3">
              <label
                htmlFor="email"
                className="text-xs font-semibold uppercase tracking-wider text-gray-400 w-16 shrink-0"
              >
                Email:
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-3 border-b border-white/10 px-6 py-3">
              <label
                htmlFor="subject"
                className="text-xs font-semibold uppercase tracking-wider text-gray-400 w-16 shrink-0"
              >
                Subject:
              </label>
              <input
                id="subject"
                type="text"
                placeholder="Project inquiry, collaboration, or hello..."
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none"
              />
            </div>

            <div className="px-6 py-5 bg-neutral-950/30">
              <label htmlFor="message" className="sr-only">
                Message
              </label>
              <textarea
                id="message"
                rows={6}
                required
                placeholder="Write your email message here..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-transparent text-sm md:text-base text-gray-100 placeholder-gray-500 focus:outline-none resize-none leading-relaxed"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 bg-neutral-950/80 px-6 py-4">
              <div className="text-xs">
                {status === "success" && (
                  <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                    <svg
                      className="w-4 h-4 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    Message sent successfully. I will reply soon.
                  </span>
                )}
                {status === "error" && (
                  <span className="text-rose-400 font-medium">
                    Failed to send. Please try again or copy my email above.
                  </span>
                )}
                {status === "idle" && (
                  <span className="text-gray-400">
                    Your message will be delivered directly to my inbox.
                  </span>
                )}
                {status === "loading" && (
                  <span className="text-cyan-400">Delivering message...</span>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-opacity disabled:opacity-50 cursor-pointer"
              >
                <span>{status === "loading" ? "Sending..." : "Send"}</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                  />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}