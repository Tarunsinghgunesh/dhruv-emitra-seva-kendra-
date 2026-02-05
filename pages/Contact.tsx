
import React from 'react';
import { BUSINESS_NAME, PHONE, EMAIL, ADDRESS, MAPS_URL } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">Connect With Us</h1>
          <p className="text-xl text-[#6E6E73] max-w-2xl mx-auto font-medium">
            We are here to help you with your digital needs. Visit us at our center or reach out online.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          <div className="bg-[#F5F5F7] p-12 rounded-[3rem] space-y-12">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#0071E3] mb-4">Location</h3>
              <p className="text-2xl font-bold mb-4">{BUSINESS_NAME}</p>
              <p className="text-lg text-[#6E6E73] mb-6">{ADDRESS}</p>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="bg-white border-2 border-[#111111] text-[#111111] px-8 py-3 rounded-full font-bold inline-flex items-center hover:bg-[#111111] hover:text-white transition-all group">
                Open in Google Maps
                <svg className="w-5 h-5 ml-2 transform group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 00-2 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-gray-200">
               <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#0071E3] mb-4">Phone & WhatsApp</h3>
                  <a href={`tel:${PHONE}`} className="text-xl font-bold block mb-2 hover:text-[#0071E3] transition-colors">{PHONE}</a>
                  <p className="text-sm text-[#6E6E73]">Mon-Sat: 9 AM - 8 PM</p>
               </div>
               <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#0071E3] mb-4">Email</h3>
                  <a href={`mailto:${EMAIL}`} className="text-xl font-bold block mb-2 hover:text-[#0071E3] transition-colors underline break-words">{EMAIL}</a>
               </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="bg-[#111111] p-10 rounded-[3rem] text-white flex-1 flex flex-col justify-center">
              <h3 className="text-3xl font-bold mb-6">Immediate Assistance?</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">The fastest way to get your work done is to message us on WhatsApp with your query. We respond within minutes during business hours.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={`https://wa.me/91${PHONE}`} className="bg-[#16A34A] text-white px-8 py-4 rounded-full font-bold text-center hover:scale-105 transition-transform flex items-center justify-center">
                   Chat on WhatsApp
                </a>
                <a href={`tel:${PHONE}`} className="bg-white text-[#111111] px-8 py-4 rounded-full font-bold text-center hover:scale-105 transition-transform flex items-center justify-center">
                   Call Now
                </a>
              </div>
            </div>
            
            <div className="rounded-[3rem] overflow-hidden flex-1 relative min-h-[300px]">
               <img src="https://picsum.photos/1200/800?city=1" alt="Bharatpur City" className="absolute inset-0 w-full h-full object-cover" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 to-transparent flex items-end p-10">
                  <p className="text-white font-medium italic">Proudly serving the community of Brij Nagar, Bharatpur.</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
