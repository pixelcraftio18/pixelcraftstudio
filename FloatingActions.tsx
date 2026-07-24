import React, { useState } from 'react';
import { 
  Sparkles, MapPin, MessageSquare, Send, CheckCircle2, Clock 
} from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyData';
import confetti from 'canvas-confetti';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Premium Website Development',
    budget: '₹25,000 - ₹50,000',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 }
    });
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Raja and Neha, I am reaching out from PixelCraft Studio website. My Name: ${formData.name || 'Client'}, Interested in: ${formData.service}, Message: ${formData.message || 'I would like to discuss a new website project.'}`
  );

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      
      {/* Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-indigo-900/15 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Direct Line To The Founders</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Start Your Project With Raja & Neha
          </h2>
          <p className="mt-4 text-slate-400 text-base">
            Reach out today. We respond within 2 hours during business hours and can start your build immediately.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-16 items-stretch">
          
          {/* Contact Hub Card (Left Column) */}
          <div className="lg:col-span-5 rounded-3xl glass-panel border border-indigo-500/30 p-8 flex flex-col justify-between bg-gradient-to-b from-indigo-950/40 via-[#070913] to-purple-950/20">
            
            <div className="space-y-6">
              
              {/* Studio Address Card */}
              <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="flex items-center gap-2.5 text-indigo-400 text-xs font-bold uppercase tracking-wider">
                  <MapPin className="w-4 h-4" />
                  <span>Studio Location</span>
                </div>
                <h4 className="text-base font-bold text-white mt-2">
                  PixelCraft Studio Headquarters
                </h4>
                <div className="text-xs text-slate-300 space-y-0.5 mt-2">
                  <p>Airforce Road</p>
                  <p>Bakshi Ka Talab, Lucknow</p>
                  <p className="text-amber-400 font-semibold">Near Genius Library</p>
                  <p className="text-slate-400">Uttar Pradesh, 226201</p>
                </div>
              </div>

              {/* Direct Leadership Contacts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Raja */}
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                  <span className="text-[10px] uppercase font-bold text-indigo-400 block">
                    Founder & Creative Dir.
                  </span>
                  <h5 className="text-sm font-bold text-white mt-1">
                    {AGENCY_INFO.founder.name}
                  </h5>
                  <p className="text-[11px] text-slate-300 mt-1">
                    {AGENCY_INFO.founder.email}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {AGENCY_INFO.founder.phone}
                  </p>
                </div>

                {/* Neha */}
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                  <span className="text-[10px] uppercase font-bold text-purple-400 block">
                    Project Manager
                  </span>
                  <h5 className="text-sm font-bold text-white mt-1">
                    {AGENCY_INFO.projectManager.name}
                  </h5>
                  <p className="text-[11px] text-slate-300 mt-1">
                    {AGENCY_INFO.projectManager.email}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {AGENCY_INFO.projectManager.phone}
                  </p>
                </div>

              </div>

              {/* Interactive Google Maps Visual Placeholder Card */}
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-slate-900/80 relative p-4 text-center">
                <div className="h-32 rounded-xl bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 flex flex-col items-center justify-center border border-indigo-500/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:16px_16px] opacity-25" />
                  <MapPin className="w-8 h-8 text-rose-500 animate-bounce relative z-10" />
                  <span className="text-xs font-bold text-white relative z-10 mt-1">
                    Airforce Road, Bakshi Ka Talab (Near Genius Library)
                  </span>
                  <span className="text-[10px] text-indigo-300 relative z-10">
                    Lucknow, Uttar Pradesh
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2 px-1">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-indigo-400" /> Mon-Sat: 9:00 AM - 8:30 PM
                  </span>
                  <span className="text-emerald-400 font-semibold">Open Now</span>
                </div>
              </div>

            </div>

            {/* Direct WhatsApp Action */}
            <div className="mt-6 pt-4 border-t border-white/10">
              <a
                href={`https://wa.me/${AGENCY_INFO.contact.whatsapp}?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Instant WhatsApp Inquiry to Raja & Neha</span>
              </a>
            </div>

          </div>

          {/* Interactive Form Card (Right Column) */}
          <div className="lg:col-span-7 rounded-3xl glass-panel border border-white/10 p-8 flex flex-col justify-between">
            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white font-heading">
                  Inquiry Received Successfully!
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                  Thank you! Raja Singh Chauhan and Neha have received your request and will reach out to you via WhatsApp/Email in under 2 hours.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                  <a
                    href={`https://wa.me/${AGENCY_INFO.contact.whatsapp}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md inline-flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Open WhatsApp Chat Now</span>
                  </a>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 text-xs font-semibold cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-white font-heading">
                  Send Us Your Website & Project Scope
                </h3>
                <p className="text-xs text-slate-400">
                  Fill out this brief form and receive a free mockup concept and quote within 24 hours.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-300 font-semibold block mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikram Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-300 font-semibold block mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="vikram@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-300 font-semibold block mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-300 font-semibold block mb-1.5">
                      Service Required
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#090d22] border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                    >
                      <option value="Premium Website Development">Premium Website Development</option>
                      <option value="Restaurant & Hospitality Website">Restaurant & Hospitality Website</option>
                      <option value="Salon & Wellness Website">Salon & Wellness Website</option>
                      <option value="Library & Education Portal">Library & Education Portal</option>
                      <option value="Logo & Complete Brand Identity">Logo & Complete Brand Identity</option>
                      <option value="3D Product Models & Architecture">3D Product Models & Architecture</option>
                      <option value="Interactive Dashboards">Interactive Dashboards</option>
                      <option value="Presentation & Pitch Decks">Presentation & Pitch Decks</option>
                      <option value="AI Video & Graphics">AI Video & Graphics</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-slate-300 font-semibold block mb-1.5">
                    Estimated Project Budget
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#090d22] border border-white/10 text-xs text-white focus:outline-none focus:border-indigo-500"
                  >
                    <option value="₹15,000 - ₹30,000 (Starter Plan)">₹15,000 - ₹30,000 (Starter Plan / $299 - $599)</option>
                    <option value="₹30,000 - ₹60,000 (Professional Plan)">₹30,000 - ₹60,000 (Professional Plan / $599 - $1,199)</option>
                    <option value="₹60,000 - ₹1,00,000 (Business Plan)">₹60,000 - ₹1,00,000 (Business Plan / $1,199 - $1,999)</option>
                    <option value="₹1,00,000+ (Enterprise Scope)">₹1,00,000+ (Enterprise Custom Scope / $2,000+)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-300 font-semibold block mb-1.5">
                    Tell us about your project vision
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Describe your current business, target audience, and any competitor websites you admire..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold text-xs shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry to Raja & Neha</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
