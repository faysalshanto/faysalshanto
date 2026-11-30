'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, RefreshCw, Film } from 'lucide-react';

export function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
    website: '', // honeypot
  });

  const [startedAt, setStartedAt] = useState<number>(() => Date.now());
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage(null);

    const fullName = `${formData.firstName} ${formData.lastName}`.trim();

    try {
      const apiRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          name: fullName,
          email: formData.email,
          message: formData.message,
          website: formData.website,
          startedAt,
        }),
      });

      const apiData = (await apiRes.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (apiRes.ok && apiData?.success) {
        setStatus('success');
        setFormData({ firstName: '', lastName: '', email: '', message: '', website: '' });
        setStartedAt(Date.now());
      } else {
        setStatus('error');
        setErrorMessage(apiData?.message || 'Failed to send message. Please try again.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error occurred. Please check your connection and try again.');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setErrorMessage(null);
  };

  if (status === 'success') {
    return (
      <div className="bg-slate-900/80 border border-cyan-500/40 p-8 rounded-3xl space-y-6 text-center shadow-[0_0_35px_rgba(6,182,212,0.15)] backdrop-blur-xl animate-in fade-in zoom-in duration-700">
        <div className="w-16 h-16 bg-cyan-500/20 text-cyan-400 rounded-full flex items-center justify-center mx-auto border border-cyan-500/40 shadow-[0_0_20px_rgba(6,182,212,0.25)]">
          <Send size={30} className="animate-pulse" />
        </div>
        <div className="space-y-2">
          <div className="text-xs font-mono text-cyan-400 tracking-widest uppercase">SIGNAL RECEIVED</div>
          <h3 className="text-2xl font-sans font-extrabold text-white">Message Delivered</h3>
          <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed font-light">
            Thank you for reaching out. Your transmission has been dispatched to{' '}
            <span className="text-cyan-400 font-semibold">faysal.shanto.official@gmail.com</span>. I will respond to your inquiry shortly.
          </p>
        </div>
        <button
          onClick={handleReset}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-black font-extrabold text-xs tracking-wider uppercase transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] cursor-pointer"
        >
          <RefreshCw size={14} /> Send Another Message
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {status === 'error' && errorMessage && (
        <div className="flex items-start gap-3 p-4 bg-red-950/40 border border-red-500/30 rounded-xl text-red-300 text-xs animate-in fade-in duration-300">
          <AlertCircle size={18} className="text-red-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold text-red-200">Failed to Send Message</p>
            <p className="text-xs text-red-300/90 mt-0.5">{errorMessage}</p>
          </div>
        </div>
      )}

      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Honeypot field for bot deterrence */}
        <input
          type="text"
          name="website"
          value={formData.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="firstName" className="block text-xs font-mono text-slate-400 mb-1 tracking-wider uppercase">
              First Name <span className="text-cyan-400">*</span>
            </label>
            <input
              id="firstName"
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              disabled={status === 'loading'}
              className="w-full px-4 py-3 bg-slate-950/80 border border-slate-700/50 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed transition duration-300"
              required
            />
          </div>
          <div>
            <label htmlFor="lastName" className="block text-xs font-mono text-slate-400 mb-1 tracking-wider uppercase">
              Last Name <span className="text-cyan-400">*</span>
            </label>
            <input
              id="lastName"
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              disabled={status === 'loading'}
              className="w-full px-4 py-3 bg-slate-950/80 border border-slate-700/50 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed transition duration-300"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-mono text-slate-400 mb-1 tracking-wider uppercase">
            Email Address <span className="text-cyan-400">*</span>
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            disabled={status === 'loading'}
            className="w-full px-4 py-3 bg-slate-950/80 border border-slate-700/50 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed transition duration-300"
            required
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-xs font-mono text-slate-400 mb-1 tracking-wider uppercase">
            Your Message <span className="text-cyan-400">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="Write your message here..."
            rows={4}
            value={formData.message}
            onChange={handleChange}
            disabled={status === 'loading'}
            className="w-full px-4 py-3 bg-slate-950/80 border border-slate-700/50 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed transition duration-300 resize-none"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full bg-gradient-to-r from-cyan-400 to-blue-600 hover:from-cyan-300 hover:to-blue-500 disabled:opacity-50 text-black font-extrabold uppercase tracking-wider py-3.5 rounded-xl transition-all duration-300 text-xs shadow-[0_0_20px_rgba(6,182,212,0.3)] flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
        >
          {status === 'loading' ? (
            <>
              <Loader2 size={16} className="animate-spin text-black" />
              <span>Transmitting Message...</span>
            </>
          ) : (
            <>
              <span>Submit Message</span>
              <Send size={15} />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
