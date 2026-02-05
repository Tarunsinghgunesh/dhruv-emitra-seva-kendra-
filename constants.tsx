
import React from 'react';
import { ServiceItem } from './types';

export const BUSINESS_NAME = "Dhruv E-Mitra Seva Kendra";
export const PHONE = "9079368240";
export const EMAIL = "tarunsinghgunesh@gmail.com";
export const ADDRESS = "Brij Nagar, Bharatpur, Rajasthan, India – 321001";
export const MAPS_URL = "https://www.google.com/maps/place/Dhruv+Emitra+seva+kendra/@27.2067216,77.5220492,737m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3973a32283868ad3:0xd87d52a2169382d9!8m2!3d27.2067169!4d77.5246241!16s%2Fg%2F11wx33n2_k";

export const SERVICES: ServiceItem[] = [
  {
    id: 'aadhaar',
    titleHindi: 'आधार कार्ड सेवाएं',
    titleEnglish: 'Aadhaar Services',
    description: 'Update address, mobile number, and reprint Aadhaar with proper verification.'
  },
  {
    id: 'pan',
    titleHindi: 'पैन कार्ड सेवाएं',
    titleEnglish: 'PAN Card Services',
    description: 'New PAN application, correction, and reprint handled accurately.'
  },
  {
    id: 'jan-aadhaar',
    titleHindi: 'जन आधार सेवाएं',
    titleEnglish: 'Jan Aadhaar Services',
    description: 'Enrollment, update, and family ID-related services.'
  },
  {
    id: 'certificates',
    titleHindi: 'जन्म एवं मृत्यु प्रमाण पत्र',
    titleEnglish: 'Birth & Death Certificate',
    description: 'Online application and correction assistance.'
  },
  {
    id: 'residence',
    titleHindi: 'आय / जाति / निवास प्रमाण पत्र',
    titleEnglish: 'Income, Caste & Residence Certificates',
    description: 'End-to-end support for government certificate applications.'
  },
  {
    id: 'pension',
    titleHindi: 'पेंशन एवं छात्रवृत्ति सेवाएं',
    titleEnglish: 'Pension & Scholarship Services',
    description: 'Assistance for government welfare and education schemes.'
  },
  {
    id: 'exams',
    titleHindi: 'सरकारी नौकरी एवं परीक्षा फॉर्म',
    titleEnglish: 'Government Job & Exam Forms',
    description: 'Accurate online form filling with document verification.'
  },
  {
    id: 'utility',
    titleHindi: 'बिजली / पानी / गैस बिल',
    titleEnglish: 'Utility Bill Payments',
    description: 'Secure and fast bill payments.'
  },
  {
    id: 'recharge',
    titleHindi: 'मोबाइल और डीटीएच रिचार्ज',
    titleEnglish: 'Mobile & DTH Recharge',
    description: 'All major service providers supported.'
  },
  {
    id: 'e-stamp',
    titleHindi: 'ई-स्टांप एवं दस्तावेज सेवाएं',
    titleEnglish: 'E-Stamp & Document Services',
    description: 'Legal and official document assistance.'
  },
  {
    id: 'printing',
    titleHindi: 'प्रिंटिंग / स्कैनिंग / फोटोकॉपी',
    titleEnglish: 'Printing & Scanning',
    description: 'High-quality document handling.'
  }
];
