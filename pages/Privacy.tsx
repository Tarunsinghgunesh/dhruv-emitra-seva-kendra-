
import React from 'react';
import { BUSINESS_NAME } from '../constants';

const Privacy: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-10">Privacy Policy</h1>
        <div className="prose prose-lg text-[#6E6E73] space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-[#111111] mb-4">1. Data Collection</h2>
            <p>At {BUSINESS_NAME}, we collect only the necessary personal information required to process government applications. This includes names, contact details, identity proof (Aadhaar, PAN), and other supporting documents as mandated by law.</p>
          </section>
          
          <section>
            <h2 className="text-2xl font-bold text-[#111111] mb-4">2. Use of Information</h2>
            <p>Your data is used strictly for the purpose of fulfilling the service request you initiated. We transmit data only to authorized government portals through encrypted channels as per E-Mitra guidelines.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#111111] mb-4">3. Data Security</h2>
            <p>We do not store your physical or digital copies of identity documents beyond the duration required to complete your service. Once the service is completed, temporary files are securely deleted.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#111111] mb-4">4. Third-Party Sharing</h2>
            <p>We do not sell, trade, or share your personal information with private third parties. Data sharing is limited to official government departments involved in your specific application process.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#111111] mb-4">5. Contact</h2>
            <p>For any privacy-related concerns, please contact us at tarunsinghgunesh@gmail.com.</p>
          </section>
        </div>
        <div className="mt-16 text-sm text-gray-400 italic">
          Last Updated: {new Date().toLocaleDateString()}
        </div>
      </div>
    </div>
  );
};

export default Privacy;
