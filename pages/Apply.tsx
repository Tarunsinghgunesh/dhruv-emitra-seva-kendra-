
import React, { useState } from 'react';
import { SERVICES } from '../constants';

const Apply: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect to WhatsApp for formal communication
    const text = `Hello Dhruv Emitra, I want to apply for a service.\nName: ${formData.name}\nMobile: ${formData.mobile}\nService: ${formData.service}\nMessage: ${formData.message}`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/919079368240?text=${encoded}`, '_blank');
  };

  return (
    <div className="pt-32 pb-24 px-6 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="md:w-1/2">
            <h1 className="text-5xl font-bold mb-8 tracking-tight">Apply Online</h1>
            <p className="text-[#6E6E73] text-lg leading-relaxed mb-8">
              Fill in your basic details and select the service you need. Our team will contact you within 24 hours to proceed with the documentation.
            </p>
            <div className="bg-[#F5F5F7] p-8 rounded-3xl border border-gray-100">
               <h3 className="font-bold mb-4 flex items-center">
                 <svg className="w-5 h-5 mr-2 text-[#0071E3]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                 Quick Note
               </h3>
               <p className="text-sm text-[#6E6E73]">Documents will be shared securely via WhatsApp or during our physical visit/call. We prioritize your privacy.</p>
            </div>
          </div>
          
          <div className="md:w-1/2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-[#111111] mb-2">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-[#F5F5F7] border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#0071E3] transition-all outline-none" 
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-[#111111] mb-2">Mobile Number</label>
                <input 
                  type="tel" 
                  required
                  value={formData.mobile}
                  onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                  className="w-full bg-[#F5F5F7] border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#0071E3] transition-all outline-none" 
                  placeholder="98765 XXXXX"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-[#111111] mb-2">Select Service</label>
                <select 
                  required
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                  className="w-full bg-[#F5F5F7] border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#0071E3] transition-all outline-none appearance-none"
                >
                  <option value="">Choose a service</option>
                  {SERVICES.map(s => <option key={s.id} value={s.titleEnglish}>{s.titleHindi} ({s.titleEnglish})</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-[#111111] mb-2">Short Message / Query</label>
                <textarea 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  rows={4}
                  className="w-full bg-[#F5F5F7] border-0 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#0071E3] transition-all outline-none resize-none" 
                  placeholder="Optional details..."
                />
              </div>
              <button type="submit" className="w-full bg-[#0071E3] text-white py-5 rounded-2xl font-bold text-lg hover:bg-[#0077ED] transition-all transform hover:scale-[1.02] shadow-xl shadow-blue-500/20 active:scale-95">
                Submit Application
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Apply;
