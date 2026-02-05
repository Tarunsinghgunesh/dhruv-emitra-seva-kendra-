
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BUSINESS_NAME } from '../constants';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Apply', path: '/apply' },
    { name: 'Track', path: '/track' },
    { name: 'Payments', path: '/payments' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'apple-blur py-3 shadow-sm' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold tracking-tight text-[#111111] hover:opacity-80 transition-opacity">
          {BUSINESS_NAME.split(' ')[0]} <span className="font-light text-[#6E6E73]">Emitra</span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-[#0071E3] ${
                location.pathname === link.path ? 'text-[#0071E3]' : 'text-[#6E6E73]'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link to="/apply" className="bg-[#0071E3] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#0077ED] transition-all transform hover:scale-105 active:scale-95">
          Get Started
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
