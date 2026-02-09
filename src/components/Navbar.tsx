import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from '../assets/logo.png';

const Navbar: React.FC = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 z-50 w-full h-20 flex items-center px-6 transition-all duration-300 backdrop-blur-md ${scrolled ? 'bg-white/80 shadow-lg' : 'bg-transparent'}`}>
      <Link to="/" className="flex items-center gap-4 hover:scale-105 transition-all duration-300 group">
        <img 
          src={Logo} 
          alt="West 60 Mwangaza" 
          className="h-14 w-14 flex-shrink-0 rounded-2xl shadow-xl group-hover:shadow-2xl group-hover:-rotate-3 transition-all duration-400"
        />
        <span className="text-2xl font-black bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent tracking-tight">
          West 60 Mwangaza
        </span>
      </Link>


      <ul className="hidden md:flex ml-auto space-x-8">
        <li><Link to="/" className={`hover:text-blue-600 transition-colors ${location.pathname === '/' ? 'text-blue-600 border-b-2 border-blue-600' : ''}`}>Home</Link></li>
        <li><Link to="/projects" className={`hover:text-blue-600 transition-colors ${location.pathname === '/projects' ? 'text-blue-600 border-b-2 border-blue-600' : ''}`}>Projects</Link></li>
        <li><Link to="/services" className={`hover:text-blue-600 transition-colors ${location.pathname === '/services' ? 'text-blue-600 border-b-2 border-blue-600' : ''}`}>Services</Link></li>
        <li><Link to="/contacts" className={`hover:text-blue-600 transition-colors ${location.pathname === '/contacts' ? 'text-blue-600 border-b-2 border-blue-600' : ''}`}>Contacts</Link></li>
      </ul>
      <button className="md:hidden ml-auto" onClick={() => setShowMenu(!showMenu)}>
        {showMenu ? <X size={24} /> : <Menu size={24} />}
      </button>
      {showMenu && (
        <ul className="absolute top-20 left-0 w-full bg-white shadow-lg md:hidden">
          <li><Link to="/" className="block py-4 px-6 hover:bg-gray-100" onClick={() => setShowMenu(false)}>Home</Link></li>
          <li><Link to="/projects" className="block py-4 px-6 hover:bg-gray-100" onClick={() => setShowMenu(false)}>Projects</Link></li>
          <li><Link to="/services" className="block py-4 px-6 hover:bg-gray-100" onClick={() => setShowMenu(false)}>Services</Link></li>
          <li><Link to="/contacts" className="block py-4 px-6 hover:bg-gray-100" onClick={() => setShowMenu(false)}>Contacts</Link></li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
