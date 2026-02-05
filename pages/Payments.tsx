
import React from 'react';
import { PHONE } from '../constants';

const Payments: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 bg-white min-h-screen">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="md:w-1/2 order-2 md:order-1">
             <div className="bg-[#F5F5F7] rounded-[3rem] p-12 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-32 h-32 bg-green-200 rounded-full blur-[80px] opacity-40"></div>
                <h2 className="text-3xl font-bold mb-8">Payment Methods</h2>
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-2xl flex items-center shadow-sm">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4 text-blue-600">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                    </div>
                    <div>
                      <h4 className="font-bold">UPI / PhonePe / Google Pay</h4>
                      <p className="text-sm text-[#6E6E73]">Direct transfer to {PHONE}</p>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-2xl flex items-center shadow-sm">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4 text-green-600">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    </div>
                    <div>
                      <h4 className="font-bold">Cash at Center</h4>
                      <p className="text-sm text-[#6E6E73]">Visit us at Brij Nagar, Bharatpur</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 p-6 bg-blue-600 rounded-2xl text-white">
                   <p className="text-sm font-medium mb-4">Steps after payment:</p>
                   <ol className="text-xs space-y-2 list-decimal list-inside opacity-90">
                     <li>Save your transaction screenshot</li>
                     <li>Send screenshot to 9079368240 via WhatsApp</li>
                     <li>Receive your digital receipt within 30 minutes</li>
                   </ol>
                </div>
             </div>
          </div>
          <div className="md:w-1/2 order-1 md:order-2">
             <h1 className="text-5xl font-bold mb-8 tracking-tight">Secure Online Payments</h1>
             <p className="text-xl text-[#6E6E73] leading-relaxed mb-8 font-medium">
               We accept all major digital payment methods to make your government service experience seamless.
             </p>
             <ul className="space-y-6">
                <li className="flex items-center text-lg font-medium">
                   <span className="text-[#16A34A] mr-3">✓</span> 100% Safe & Secure
                </li>
                <li className="flex items-center text-lg font-medium">
                   <span className="text-[#16A34A] mr-3">✓</span> Instant Confirmation
                </li>
                <li className="flex items-center text-lg font-medium">
                   <span className="text-[#16A34A] mr-3">✓</span> Official GST Invoicing Available
                </li>
             </ul>
             <div className="mt-12">
               <a href={`https://wa.me/91${PHONE}?text=Hello, I want to make a payment for a service.`} className="bg-[#111111] text-white px-10 py-5 rounded-full font-bold inline-flex items-center hover:bg-gray-800 transition-all">
                  Request Payment QR 
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"/></svg>
               </a>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payments;
