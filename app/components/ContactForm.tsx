"use client";

import { useState } from "react";
import { Send, CheckCircle, Lock } from "lucide-react";

type FormData = {
  name: string;
  phone: string;
  email: string;
  address: string;
  livingInHome: string;
  situation: string;
  contactMethod: string;
  message: string;
};

const empty: FormData = {
  name: "",
  phone: "",
  email: "",
  address: "",
  livingInHome: "",
  situation: "",
  contactMethod: "",
  message: "",
};

const inputClass =
  "w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-charcoal placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition text-sm";

const labelClass = "block text-sm font-semibold text-navy mb-1.5";

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(empty);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // No backend connected yet — wire to Netlify Forms, Formspree, or Supabase later.
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 900);
  }

  if (submitted) {
    return (
      <section id="contact" className="py-20 md:py-24 bg-white">
        <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
          <div className="bg-green-50 border border-green-100 rounded-2xl p-12">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-navy mb-3">
              Thank You
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Your information has been received. Someone from our team will
              follow up with you soon.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 md:py-24 bg-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-block bg-gold/10 border border-gold/25 text-gold-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
            Get Started
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-4">
            Tell Us About Your Property
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Share a few details below and someone from our team will follow up
            to discuss your situation.
          </p>
        </div>

        {/* Form */}
        <div className="bg-cream rounded-2xl border border-cream-dark p-6 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Name + Phone */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>
                  Full Name <span className="text-red-400">*</span>
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>
                  Phone Number <span className="text-red-400">*</span>
                </label>
                <input
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="(555) 555-5555"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className={labelClass}>Email Address</label>
              <input
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className={inputClass}
              />
            </div>

            {/* Property address */}
            <div>
              <label className={labelClass}>
                Property Address <span className="text-red-400">*</span>
              </label>
              <input
                name="address"
                type="text"
                required
                value={form.address}
                onChange={handleChange}
                placeholder="Street address of the property"
                className={inputClass}
              />
            </div>

            {/* Living in home + Contact method */}
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>
                  Are you living in the home?
                </label>
                <select
                  name="livingInHome"
                  value={form.livingInHome}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select an option</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                  <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Preferred contact method</label>
                <select
                  name="contactMethod"
                  value={form.contactMethod}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select an option</option>
                  <option value="phone">Phone call</option>
                  <option value="text">Text message</option>
                  <option value="email">Email</option>
                </select>
              </div>
            </div>

            {/* Situation */}
            <div>
              <label className={labelClass}>
                What best describes your situation?
              </label>
              <select
                name="situation"
                value={form.situation}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select an option</option>
                <option value="behind-on-mortgage">
                  Behind on mortgage payments
                </option>
                <option value="facing-foreclosure">Facing foreclosure</option>
                <option value="tax-lien">Tax lien or property debt</option>
                <option value="need-to-sell-quickly">
                  Need to sell quickly
                </option>
                <option value="inherited-property">Inherited property</option>
                <option value="major-repairs">
                  Property needs major repairs
                </option>
                <option value="exploring-options">
                  Just exploring options
                </option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className={labelClass}>
                Tell us more about your situation
              </label>
              <textarea
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Share anything that would help us understand your situation better. There is no wrong answer."
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-navy text-white font-semibold py-4 rounded-xl hover:bg-navy-600 transition-all hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed text-base mt-2"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    />
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  Request a Call
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Privacy note */}
            <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400 pt-1">
              <Lock className="w-3 h-3" />
              <span>
                Your information will only be used to follow up about your
                property situation.
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
