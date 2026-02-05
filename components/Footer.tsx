
import React from 'react';
import { Link } from 'react-router-dom';
import { BUSINESS_NAME, PHONE, EMAIL, ADDRESS, MAPS_URL } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F5F5F7] py-20 px-6 border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-bold mb-6">{BUSINESS_NAME}</h2>
            <p className="text-[#6E6E73] max-w-sm mb-8 leading-relaxed">
              Authorized Government Service Center bringing digital transparency and speed to every citizen in Bharatpur.
            </p>
            <div className="flex space-x-4">
               <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="bg-white p-3 rounded-full border border-gray-200 hover:border-[#0071E3] transition-colors shadow-sm">
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
               </a>
               <a href={`tel:${PHONE}`} className="bg-white p-3 rounded-full border border-gray-200 hover:border-[#0071E3] transition-colors shadow-sm">
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
               </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#111111] mb-6">Services</h3>
            <ul className="space-y-4">
              <li><Link to="/services" className="text-sm text-[#6E6E73] hover:text-[#0071E3] transition-colors">Aadhaar Services</Link></li>
              <li><Link to="/services" className="text-sm text-[#6E6E73] hover:text-[#0071E3] transition-colors">PAN Applications</Link></li>
              <li><Link to="/services" className="text-sm text-[#6E6E73] hover:text-[#0071E3] transition-colors">Pension Schemes</Link></li>
              <li><Link to="/services" className="text-sm text-[#6E6E73] hover:text-[#0071E3] transition-colors">Govt Job Forms</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#111111] mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="text-sm text-[#6E6E73]">{ADDRESS}</li>
              <li><a href={`tel:${PHONE}`} className="text-sm text-[#6E6E73] hover:text-[#0071E3]">{PHONE}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="text-sm text-[#6E6E73] hover:text-[#0071E3]">{EMAIL}</a></li>
              <li><Link to="/privacy" className="text-sm text-[#6E6E73] hover:text-[#0071E3]">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-200 text-center">
          <p className="text-xs text-[#86868B]">
            © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved. Government Authorized Emitra Center.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
