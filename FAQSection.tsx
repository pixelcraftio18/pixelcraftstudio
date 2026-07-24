import React, { useState } from 'react';
import { Sparkles, X, Calendar, Clock, CheckCircle2, User, Phone, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { AGENCY_INFO } from '../data/agencyData';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefillPlan?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  prefillPlan
}) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    projectScope: prefillPlan || 'Full Custom Website & Branding',
    preferredDate: 'Tomorrow at 4:00 PM IST',
    meetingFormat: 'Google Meet Video'
  });

  if (!isOpen) return null;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 }
    });
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Raja Singh Chauhan & Neha! I have booked a Free Consultation for: ${formData.projectScope}. My Name: ${formData.name || 'Client'}, Phone: ${formData.phone || 'N/A'}, Time: ${formData.preferredDate}.`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-xl rounded-3xl glass-panel border border-indigo-500/50 p-6 sm:p-8 bg-[#090c1f] shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 1 ? (
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-[11px] font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>30-Minute Free Strategy Session</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              Book Consultation With Raja & Neha
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Receive a live website blueprint, design breakdown, and accurate pricing estimate.
            </p>

            <form onSubmit={handleConfirm} className="space-y-4 mt-6">
              <div>
                <label className="text-xs text-slate-300 font-semibold block mb-1">
                  Your Name / Business *
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma (The Heritage Resort)"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-300 font-semibold block mb-1">
                    WhatsApp / Phone *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-slate-300 font-semibold block mb-1">
                    Project Goal / Scope
                  </label>
                  <input
                    type="text"
                    value={formData.projectScope}
                    onChange={(e) => setFormData({ ...formData, projectScope: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-300 font-semibold block mb-1">
                    Select Slot
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <select
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0a0d24] border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                    >
                      <option value="Today at 6:00 PM IST">Today at 6:00 PM IST</option>
                      <option value="Tomorrow at 11:00 AM IST">Tomorrow at 11:00 AM IST</option>
                      <option value="Tomorrow at 4:00 PM IST">Tomorrow at 4:00 PM IST</option>
                      <option value="Saturday at 3:00 PM IST">Saturday at 3:00 PM IST</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-slate-300 font-semibold block mb-1">
                    Meeting Format
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <select
                      value={formData.meetingFormat}
                      onChange={(e) => setFormData({ ...formData, meetingFormat: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0a0d24] border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                    >
                      <option value="Google Meet Video">Google Meet Video</option>
                      <option value="WhatsApp Voice / Video">WhatsApp Voice / Video</option>
                      <option value="Direct Phone Call">Direct Phone Call</option>
                      <option value="In-Person at Lucknow Office">In-Person at Lucknow Office</option>
                    </select>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold text-xs shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer mt-4"
              >
                <Sparkles className="w-4 h-4" />
                <span>Confirm & Lock Free Consultation Slot</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-bold text-white font-heading">
              Consultation Confirmed!
            </h3>
            <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
              Raja Singh Chauhan and Neha have reserved your slot for <strong>{formData.preferredDate}</strong> ({formData.meetingFormat}).
            </p>

            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
              <a
                href={`https://wa.me/${AGENCY_INFO.contact.whatsapp}?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg flex items-center justify-center gap-2"
              >
                <span>Instant WhatsApp Sync</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                onClick={onClose}
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 text-xs font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
