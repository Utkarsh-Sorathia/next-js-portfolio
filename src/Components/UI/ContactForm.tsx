'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  AppWindow,
  Briefcase,
  CheckCircle,
  Globe,
  Handshake,
  MessageCircle,
  Rocket,
  Send,
  Server,
  Smartphone,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { useGoogleReCaptcha } from '@/hooks/useGoogleReCaptcha';
import SnowCap from '@/Components/seasonal/christmas/SnowCap';
import SentCelebration from '@/Components/seasonal/christmas/SentCelebration';
import { useChristmas } from '@/Components/seasonal/christmas/ChristmasContext';
import FormSelect from '@/Components/UI/FormSelect';
import { JOB_OPPORTUNITY, projectTypes } from '@/data/enquiry';

const emptyForm = { name: '', email: '', projectType: '', message: '' };

const projectTypeIcons: Record<(typeof projectTypes)[number], LucideIcon> = {
  'Business Website': Globe,
  'Web Application': AppWindow,
  'Mobile App': Smartphone,
  'Backend / API': Server,
  'Play Store Release or App Fix': Rocket,
  'Maintenance & Support': Wrench,
  'Agency Collaboration': Handshake,
  'Job Opportunity': Briefcase,
  Other: MessageCircle,
};
const projectTypeOptions = projectTypes.map((value) => ({ value, icon: projectTypeIcons[value] }));

const ContactForm = () => {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [formData, setFormData] = useState(emptyForm);
  const isJob = formData.projectType === JOB_OPPORTUNITY;

  const { decor } = useChristmas();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [message, setMessage] = useState("");
  const cardRef = useRef<HTMLDivElement>(null);

  // The card gets much shorter once the form is replaced by the success message, which left
  // "Message Sent!" hidden behind the navbar. Bring it back into view after the swap.
  useEffect(() => {
    if (!isSuccess) return;
    const timer = setTimeout(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      cardRef.current?.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' });
    }, 350);
    return () => clearTimeout(timer);
  }, [isSuccess]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (message) setMessage("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name) {
      setMessage("Please enter your name.");
      return;
    }
    if (!formData.email) {
      setMessage("Please enter your email.");
      return;
    }
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email)) {
      setMessage("Please enter a valid email address.");
      return;
    }
    if (!formData.projectType) {
      setMessage("Please choose a project type.");
      document.getElementById('contact-project-type')?.focus();
      return;
    }
    if (!formData.message) {
      setMessage("Please enter your message.");
      return;
    }

    if (!executeRecaptcha) {
      setMessage("ReCAPTCHA not ready. Please try again.");
      return;
    }

    setIsSubmitting(true);
    setMessage("");

    try {
      const gRecaptchaToken = await executeRecaptcha('contact_form');
      if (!gRecaptchaToken) throw new Error("Recaptcha verification failed");

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, gRecaptchaToken }),
      });

      if (response.ok) {
        setIsSuccess(true);
        setFormData(emptyForm);
      } else {
        const data = await response.json();
        setMessage(data.error || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      setMessage('Something went wrong. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      ref={cardRef}
      className="bg-zinc-900/50 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-zinc-800/50 relative overflow-hidden"
    >
      <SnowCap />
      {isSuccess && <SentCelebration />}
      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.div
            key="success"
            role="alert"
            aria-live="polite"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center py-12 text-center"
          >
            <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="w-10 h-10" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-zinc-100">Message Sent!</h3>
            <p className="text-zinc-400 mb-8">
              {decor
                ? "It's on Santa's sleigh and heading my way. Thank you for reaching out, I'll get back to you as soon as possible. Merry Christmas!\u00a0🎅"
                : "Thank you for reaching out. I'll get back to you as soon as possible."}
            </p>
            <button
              onClick={() => setIsSuccess(false)}
              className="xmas-btn px-8 py-3 bg-(--primaryColor) text-white rounded-full font-bold hover:scale-105 transition-transform"
              aria-label="Send another message"
            >
              Send Another
            </button>
          </motion.div>
        ) : (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <h3 id="contact-form-title" className="text-2xl font-bold mb-8 text-zinc-100">Send Me a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-5" aria-labelledby="contact-form-title">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="text-sm font-semibold text-zinc-400 ml-1">
                    Name <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    disabled={isSubmitting}
                    required
                    aria-required="true"
                    className="xmas-snow-input w-full px-5 py-3.5 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 focus:ring-2 focus:ring-(--primaryColor) focus:border-transparent outline-none transition-all placeholder:text-zinc-600"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="text-sm font-semibold text-zinc-400 ml-1">
                    Email <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    disabled={isSubmitting}
                    required
                    aria-required="true"
                    className="xmas-snow-input w-full px-5 py-3.5 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 focus:ring-2 focus:ring-(--primaryColor) focus:border-transparent outline-none transition-all placeholder:text-zinc-600"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label id="contact-project-type-label" htmlFor="contact-project-type" className="text-sm font-semibold text-zinc-400 ml-1">
                  Project type <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <FormSelect
                  id="contact-project-type"
                  value={formData.projectType}
                  options={projectTypeOptions}
                  onChange={(projectType) => {
                    setFormData((prev) => ({ ...prev, projectType }));
                    if (message) setMessage("");
                  }}
                  disabled={isSubmitting}
                  required
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="text-sm font-semibold text-zinc-400 ml-1">
                  Message <span className="text-red-500" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={
                    isJob
                      ? 'Tell me about the role, the team and the location.'
                      : 'What are you trying to achieve, which features do you need, and when would you like it ready?'
                  }
                  disabled={isSubmitting}
                  required
                  aria-required="true"
                  className="xmas-snow-input w-full px-5 py-3.5 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 focus:ring-2 focus:ring-(--primaryColor) focus:border-transparent outline-none transition-all resize-none placeholder:text-zinc-600"
                />
              </div>

              <div className="flex flex-col items-center gap-4 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="xmas-btn w-full max-w-[200px] py-3.5 rounded-2xl bg-(--primaryColor) text-white font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all shadow-xl shadow-(--primaryColor)/20 active:scale-95 group"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true" />
                  ) : (
                    <>
                      <span className="text-sm">Send Message</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>

                {message && (
                  <div 
                    role="alert"
                    aria-live="polite"
                    className="flex items-center justify-start gap-2.5 text-(--primaryColor) animate-in fade-in slide-in-from-top-1 duration-300 px-1"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em]">{message}</span>
                  </div>
                )}
                <p className="text-[10px] text-zinc-500 text-center leading-relaxed max-w-[300px]">
                  Protected by reCAPTCHA. Google{' '}
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer" className="underline hover:text-zinc-400">
                    Privacy
                  </a>{' '}
                  &{' '}
                  <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer" className="underline hover:text-zinc-400">
                    Terms
                  </a>{' '}
                  apply.
                </p>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContactForm;
