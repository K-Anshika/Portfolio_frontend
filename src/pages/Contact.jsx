import React, { useState } from "react";

export function Contact({ showContactForm, setShowContactForm, theme }) {
  // [ADDED] Controlled form state + submission feedback for Nodemailer backend integration
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ loading: false, text: "", error: false });

  // =========================================================================
  // NODEMAILER BACKEND API ENDPOINT
  const NODEMAILER_API_URL = import.meta.env.VITE_API_URL || "https://portfolio-backend-mail.onrender.com/api/contact";
  // =========================================================================

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, text: "", error: false });

    try {
      const response = await fetch(NODEMAILER_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ loading: false, text: "Message sent successfully!", error: false });
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => {
          setStatus({ loading: false, text: "", error: false });
          setShowContactForm(false);
        }, 1500);
      } else {
        setStatus({ loading: false, text: data.error || "Failed to send message.", error: true });
      }
    } catch (err) {
      setStatus({
        loading: false,
        text: "Backend server offline. Start server/nodemailerServer.js to send emails.",
        error: true,
      });
    }
  };

  return (
    <>
      {showContactForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-hide-cover">
          {/* Form Box */}
          <div
            className={`relative w-full max-w-md ${theme.surface} border ${theme.border} rounded-2xl p-6 sm:p-8 shadow-2xl transition-all duration-300 ${theme.glow}`}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowContactForm(false)}
              aria-label="Close Contact Modal"
              className={`absolute top-4 right-5 text-2xl ${theme.textSecondary} hover:text-red-400 cursor-pointer`}
            >
              ×
            </button>

            {/* Heading */}
            <h2 className={`text-2xl font-bold ${theme.fontHeading} mb-1`}>
              Contact Me
            </h2>

            <p className={`text-xs sm:text-sm ${theme.textSecondary} mb-5`}>
              Send a message directly to my inbox.
            </p>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className={`block text-xs sm:text-sm ${theme.textSecondary} mb-1`}>
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className={`w-full px-4 py-2.5 ${theme.bg} border ${theme.border} rounded-lg ${theme.textPrimary} text-sm outline-none focus:ring-2 focus:ring-violet-400`}
                />
              </div>

              {/* Email */}
              <div>
                <label className={`block text-xs sm:text-sm ${theme.textSecondary} mb-1`}>
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className={`w-full px-4 py-2.5 ${theme.bg} border ${theme.border} rounded-lg ${theme.textPrimary} text-sm outline-none focus:ring-2 focus:ring-violet-400`}
                />
              </div>

              {/* Message */}
              <div>
                <label className={`block text-xs sm:text-sm ${theme.textSecondary} mb-1`}>
                  Message
                </label>
                <textarea
                  rows="4"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  className={`w-full px-4 py-2.5 ${theme.bg} border ${theme.border} rounded-lg ${theme.textPrimary} text-sm outline-none resize-none focus:ring-2 focus:ring-violet-400`}
                ></textarea>
              </div>

              {/* Status Feedback Banner */}
              {status.text && (
                <p className={`text-xs font-medium ${status.error ? "text-red-400" : "text-emerald-400"}`}>
                  {status.text}
                </p>
              )}

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={status.loading}
                  className={`flex-1 ${theme.accentBg} py-2.5 rounded-lg font-bold text-sm transition-transform hover:scale-[1.02] cursor-pointer disabled:opacity-50`}>
                  {status.loading ? "Sending..." : "Send Message"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowContactForm(false)}
                  className={`px-5 py-2.5 rounded-lg border ${theme.border} ${theme.textSecondary} text-sm hover:opacity-80 cursor-pointer`}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}