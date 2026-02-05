
import React from 'react';
import { BUSINESS_NAME } from '../constants';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* SECTION 1: INTRODUCTION (WITH IMAGE) */}
        <section className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center mb-32 animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out">
          <div className="w-full lg:w-1/2">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gray-50 rounded-[20px] -z-10 group-hover:bg-gray-100 transition-colors"></div>
              <img 
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=1200" 
                alt="Modern Digital Service Center Interior" 
                className="w-full h-auto rounded-[16px] shadow-2xl shadow-black/5 object-cover aspect-[4/3]"
              />
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <span className="text-[#0071E3] font-bold tracking-widest uppercase text-sm mb-4 block">Authorized E-Mitra</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#111111] mb-8 tracking-tight leading-[1.1]">
              About {BUSINESS_NAME}
            </h1>
            <p className="text-xl text-[#6E6E73] leading-relaxed font-medium">
              Dhruv E-Mitra Seva Kendra is a trusted digital service center providing 
              government-authorized services to citizens in a simple, transparent, 
              and reliable manner. Our focus is on accuracy, clarity, and timely 
              support for every service request.
            </p>
          </div>
        </section>

        {/* SECTION 2: OUR PURPOSE */}
        <section className="py-24 border-t border-gray-100 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200 ease-out">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-[#111111] mb-8">Our Purpose</h2>
            <p className="text-2xl md:text-3xl text-[#111111] leading-tight font-semibold tracking-tight">
              Our purpose is to simplify government-related digital work for local 
              citizens by offering guided assistance, secure document handling, 
              and clear communication throughout the process.
            </p>
          </div>
        </section>

        {/* SECTION 3: WHY PEOPLE TRUST US */}
        <section className="py-24 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-400 ease-out">
          <h2 className="text-sm font-bold tracking-widest uppercase text-[#6E6E73] mb-12">Why People Trust Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-[#0071E3]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
              </div>
              <h3 className="text-xl font-bold text-[#111111] mb-4">Authorized Services</h3>
              <p className="text-[#6E6E73] leading-relaxed">
                Full access to government-authorized digital services with official validation.
              </p>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-[#16A34A]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              </div>
              <h3 className="text-xl font-bold text-[#111111] mb-4">Transparent Guidance</h3>
              <p className="text-[#6E6E73] leading-relaxed">
                Clear guidance and transparent processes so you always know your status.
              </p>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-300">
              <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              </div>
              <h3 className="text-xl font-bold text-[#111111] mb-4">Accuracy & Speed</h3>
              <p className="text-[#6E6E73] leading-relaxed">
                We focus on precision and rapid processing for all your essential documents.
              </p>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
};

export default About;
