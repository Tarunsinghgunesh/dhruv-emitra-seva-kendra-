
import React from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS_NAME, SERVICES, PHONE } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center px-6 pt-20 hero-gradient relative">
        <div className="max-w-4xl w-full text-center z-10">
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-[#111111] mb-8 animate-in fade-in slide-in-from-bottom-10 duration-1000">
            {BUSINESS_NAME}
          </h1>
          <p className="text-xl md:text-2xl text-[#6E6E73] mb-12 max-w-2xl mx-auto font-medium leading-snug animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
            Modern digital services for government work — fast, reliable, and transparent.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-500">
            <Link to="/apply" className="w-full sm:w-auto bg-[#0071E3] text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-[#0077ED] transition-all transform hover:scale-105 shadow-xl shadow-blue-500/20">
              Apply Online
            </Link>
            <a href={`https://wa.me/91${PHONE}`} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto border-2 border-[#111111] text-[#111111] px-10 py-4 rounded-full text-lg font-bold hover:bg-[#111111] hover:text-white transition-all transform hover:scale-105">
              WhatsApp Support
            </a>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-40">
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>
        </div>
      </section>

      {/* Trust Statements */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-8 rounded-3xl bg-[#F5F5F7] hover:bg-white border-2 border-transparent hover:border-[#0071E3] transition-all duration-500 group">
              <div className="w-12 h-12 bg-[#0071E3] text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Govt. Authorized</h3>
              <p className="text-[#6E6E73] leading-relaxed">Officially licensed E-Mitra center providing secure access to over 100+ digital services.</p>
            </div>
            
            <div className="p-8 rounded-3xl bg-[#F5F5F7] hover:bg-white border-2 border-transparent hover:border-[#16A34A] transition-all duration-500 group">
              <div className="w-12 h-12 bg-[#16A34A] text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Fast Processing</h3>
              <p className="text-[#6E6E73] leading-relaxed">We prioritize your applications to ensure minimal waiting time for all certifications and ID work.</p>
            </div>

            <div className="p-8 rounded-3xl bg-[#F5F5F7] hover:bg-white border-2 border-transparent hover:border-[#0071E3] transition-all duration-500 group">
              <div className="w-12 h-12 bg-[#0071E3] text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 003 11c0-2.778 1.125-5.295 2.959-7.13M12 11v12m0-12c0-3.517 1.009-6.799 2.753-9.571m3.44 2.04l-.054.09A10.003 10.003 0 0121 11c0 2.778-1.125 5.295-2.959 7.13M12 11V1"/></svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Transparent Pricing</h3>
              <p className="text-[#6E6E73] leading-relaxed">No hidden fees. Every service is provided with a clear receipt and standard government charges.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-24 px-6 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-5xl font-bold tracking-tight mb-4">Essential Services</h2>
              <p className="text-xl text-[#6E6E73]">Get all your important documents handled professionally in one place.</p>
            </div>
            <Link to="/services" className="text-[#0071E3] font-bold text-lg flex items-center group">
              View all services <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.slice(0, 4).map((service) => (
              <div key={service.id} className="bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                <span className="inline-block px-3 py-1 bg-blue-50 text-[#0071E3] text-xs font-bold rounded-full mb-6 uppercase tracking-widest">{service.titleEnglish}</span>
                <h3 className="text-2xl font-bold mb-3">{service.titleHindi}</h3>
                <p className="text-[#6E6E73] text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 bg-white text-center">
        <div className="max-w-4xl mx-auto bg-[#111111] rounded-[3rem] p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 relative z-10 leading-tight">Ready to start your digital application?</h2>
          <p className="text-gray-400 text-lg mb-10 relative z-10 max-w-xl mx-auto">Skip the long queues and let us handle the paperwork for you. Submit your details online now.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <Link to="/apply" className="bg-[#0071E3] text-white px-12 py-5 rounded-full text-lg font-bold hover:bg-[#0077ED] transition-all shadow-lg shadow-blue-500/30">Apply Now</Link>
            <Link to="/contact" className="bg-white/10 text-white px-12 py-5 rounded-full text-lg font-bold hover:bg-white/20 backdrop-blur-md transition-all">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
