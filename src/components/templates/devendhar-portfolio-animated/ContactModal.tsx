// @ts-nocheck
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle2, Mail, User, MessageSquare } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Full-Stack Web Development',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      setFormData({ name: '', email: '', service: 'Full-Stack Web Development', message: '' });
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative w-full max-w-lg bg-[#141414] border border-[#2A2A2A] rounded-3xl p-6 sm:p-8 text-[#D7E2EA] shadow-2xl overflow-hidden my-auto"
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/10 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-12 text-center flex flex-col items-center justify-center space-y-4"
              >
                <CheckCircle2 className="w-16 h-16 text-emerald-400 animate-bounce" />
                <h3 className="text-2xl font-bold uppercase tracking-wide text-white">Message Sent!</h3>
                <p className="text-gray-300 max-w-xs text-sm">
                  Thanks for reaching out, {formData.name || 'friend'}! Devender will get back to you shortly.
                </p>
              </motion.div>
            ) : (
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-wide mb-2 hero-heading">
                  Let’s Build Something
                </h2>
                <p className="text-sm text-gray-400 mb-6 uppercase tracking-wider">
                  Transforming ideas into production-ready applications.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-400 mb-1">
                      Your Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Vance"
                        className="w-full bg-[#0C0C0C] border border-[#2A2A2A] rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-[#BBCCD7] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-400 mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full bg-[#0C0C0C] border border-[#2A2A2A] rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-[#BBCCD7] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-400 mb-1">
                      Interested Service
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-[#0C0C0C] border border-[#2A2A2A] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#BBCCD7] transition-colors text-[#D7E2EA]"
                    >
                      <option value="Full-Stack Web Development">Full-Stack Web Development</option>
                      <option value="SaaS Application">SaaS Application</option>
                      <option value="AI & Automation Integration">AI &amp; Automation Integration</option>
                      <option value="Corporate / Business Website">Corporate / Business Website</option>
                      <option value="Portfolio Website">Portfolio Website</option>
                      <option value="UI/UX & Product Design">UI/UX &amp; Product Design</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-400 mb-1">
                      Project Details
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell me about your vision, goals, or requirements..."
                        className="w-full bg-[#0C0C0C] border border-[#2A2A2A] rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-[#BBCCD7] transition-colors resize-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 rounded-full font-medium uppercase tracking-widest py-3.5 text-sm text-white flex items-center justify-center space-x-2 transition-transform active:scale-95 cursor-pointer"
                    style={{
                      background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                      boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1',
                    }}
                  >
                    <span>Send Inquiry</span>
                    <Send className="w-4 h-4 ml-1" />
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
