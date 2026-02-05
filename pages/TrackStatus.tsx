
import React from 'react';
import { Link } from 'react-router-dom';
import { PHONE } from '../constants';

const TrackStatus: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 bg-[#F5F5F7] min-h-screen">
      <div className="max-w-4xl mx-auto text-center">
        <header className="mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">Track Application</h1>
          <p className="text-xl text-[#6E6E73] font-medium">Monitoring your government application status made simple.</p>
        </header>

        <div className="bg-white p-12 rounded-[3rem] shadow-sm mb-12">
          <h2 className="text-2xl font-bold mb-8">How it works</h2>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 relative">
            {/* Step 1 */}
            <div className="flex-1 text-center">
              <div className="w-16 h-16 bg-blue-50 text-[#0071E3] rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-100">
                <span className="text-xl font-bold">1</span>
              </div>
              <h3 className="font-bold mb-2">Pending</h3>
              <p className="text-xs text-[#6E6E73]">Form submitted to our center</p>
            </div>
            
            <div className="hidden md:block w-12 h-0.5 bg-gray-100"></div>

            {/* Step 2 */}
            <div className="flex-1 text-center">
              <div className="w-16 h-16 bg-blue-50 text-[#0071E3] rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-100">
                <span className="text-xl font-bold">2</span>
              </div>
              <h3 className="font-bold mb-2">In Process</h3>
              <p className="text-xs text-[#6E6E73]">Under government verification</p>
            </div>

            <div className="hidden md:block w-12 h-0.5 bg-gray-100"></div>

            {/* Step 3 */}
            <div className="flex-1 text-center">
              <div className="w-16 h-16 bg-green-50 text-[#16A34A] rounded-full flex items-center justify-center mx-auto mb-4 border border-green-100">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
              </div>
              <h3 className="font-bold mb-2">Completed</h3>
              <p className="text-xs text-[#6E6E73]">Document ready for pickup/download</p>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-gray-100">
            <p className="text-[#6E6E73] mb-8">
              We provide regular status updates directly to your registered WhatsApp number or via phone call. You don't need to visit our office to check progress.
            </p>
            <a href={`https://wa.me/91${PHONE}`} target="_blank" rel="noopener noreferrer" className="bg-[#0071E3] text-white px-10 py-4 rounded-full font-bold inline-flex items-center hover:bg-[#0077ED] transition-all">
              Contact Support for Status 
              <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackStatus;
