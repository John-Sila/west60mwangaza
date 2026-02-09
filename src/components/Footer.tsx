import React from 'react';
import { Link } from 'react-router-dom';
import { LuClock, LuMapPinned } from "react-icons/lu";
import { FaBuildingCircleCheck, FaGasPump, FaPhone, FaPhoneVolume, FaWhatsapp } from "react-icons/fa6";
import { IoMailUnread } from "react-icons/io5";
import { LucideParkingCircle } from 'lucide-react';

const Footer: React.FC = () => (
  <footer className="bg-linear-to-r from-[#0d0d0c] via-[#184d37] to-[#0d0d0c] text-white py-16 px-6">
    <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-12 text-center md:text-left">
      {/* Logo & Brand */}
      <div className="md:order-1">
        <h3 className="text-3xl font-black mb-6 flex items-center justify-center md:justify-start gap-3">
          <div className="w-12 h-12 p-2 bg-gradient-to-br from-[#d3ae4e] via-[#bead5e] to-[#184d37] rounded-2xl flex items-center justify-center shadow-2xl">
            <FaBuildingCircleCheck className="w-8 h-8 text-[#0d0d0c]" />
          </div>
          <span className="bg-linear-to-r from-[#d3ae4e] to-[#bead5e] bg-clip-text text-transparent drop-shadow-lg">
            West 60 Mwangaza
          </span>
        </h3>
        <p className="text-white/80 text-lg font-light max-w-md mx-auto md:mx-0 leading-relaxed">
          Premier real estate in East Africa.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="text-xl font-bold mb-6 text-[#d3ae4e] border-b border-[#d3ae4e]/30 pb-2">Quick Links</h4>
        <ul className="space-y-3">
          <li><Link to="/" className="block py-2 px-3 rounded-xl hover:bg-[#184d37]/20 hover:text-[#d3ae4e] hover:shadow-lg transition-all duration-300 font-medium">Home</Link></li>
          <li><Link to="/projects" className="block py-2 px-3 rounded-xl hover:bg-[#184d37]/20 hover:text-[#d3ae4e] hover:shadow-lg transition-all duration-300 font-medium">Projects</Link></li>
          <li><Link to="/services" className="block py-2 px-3 rounded-xl hover:bg-[#184d37]/20 hover:text-[#d3ae4e] hover:shadow-lg transition-all duration-300 font-medium">Services</Link></li>
          <li><Link to="/contacts" className="block py-2 px-3 rounded-xl hover:bg-[#184d37]/20 hover:text-[#d3ae4e] hover:shadow-lg transition-all duration-300 font-medium">Contacts</Link></li>
        </ul>
      </div>

      {/* Services */}
      <div>
        <h4 className="text-xl font-bold mb-6 text-[#bead5e] border-b border-[#bead5e]/30 pb-2">Our Services</h4>
        <ul className="space-y-3">
          <li className="py-2 px-3 rounded-xl hover:bg-[#3a4e1e]/30 hover:text-[#d3ae4e] hover:shadow-md transition-all duration-300 cursor-pointer font-medium">Land Sales</li>
          <li className="py-2 px-3 rounded-xl hover:bg-[#3a4e1e]/30 hover:text-[#d3ae4e] hover:shadow-md transition-all duration-300 cursor-pointer font-medium">Property Management</li>
          <li className="py-2 px-3 rounded-xl hover:bg-[#3a4e1e]/30 hover:text-[#d3ae4e] hover:shadow-md transition-all duration-300 cursor-pointer font-medium">Consulting</li>
        </ul>
      </div>

      {/* Contact - Updated with Full Katani Address */}
      <div className="md:order-2">
        <h4 className="text-xl font-bold mb-6 text-[#184d37] border-b border-[#184d37]/30 pb-2">Visit Us</h4>
        <div className="space-y-4 text-lg">
          {/* Full Address in Premium Card */}
          <div className="p-6 bg-[#184d37]/20 backdrop-blur-sm rounded-3xl border border-[#d3ae4e]/30 hover:border-[#d3ae4e]/50 transition-all group">
            <p className="text-white/95 flex items-start gap-3 mb-2">
              <div className="w-10 h-10 p-2 mt-1 bg-linear-to-r from-[#d3ae4e] to-[#bead5e] rounded-xl flex items-center justify-center shadow-xl flex-shrink-0">
                <LuMapPinned className="w-6 h-6 text-[#0d0d0c]" />
              </div>
              <span className="font-medium leading-relaxed">
                Katani Repen Complex<br/>
                <span className="text-sm text-white/80">4th Floor, Room 411</span><br/>
                Next to Shell Petrol Station<br/>
                Mombasa Road
              </span>
            </p>
          </div>
          
          {/* Email */}
          <p className="flex items-center gap-3 p-4 bg-[#184d37]/20 rounded-2xl hover:bg-[#184d37]/30 transition-all hover:text-[#d3ae4e] cursor-pointer group">
            <div className="w-10 h-10 p-2 bg-linear-to-r from-[#d3ae4e] to-[#bead5e] rounded-xl flex items-center justify-center shadow-xl flex-shrink-0">
              <IoMailUnread className="w-6 h-6 text-[#0d0d0c]" />
            </div>
            <a href="mailto:info@west60mwangaza.com" className="font-semibold hover:underline">info@west60mwangaza.com</a>
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <a href="https://wa.me/254700123456" className="w-full sm:w-auto bg-linear-to-r from-[#184d37] to-[#3a4e1e] text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-[#184d37]/40 transition-all duration-300 text-center flex items-center justify-center gap-2">
              < FaWhatsapp /> WhatsApp
            </a>
            <a href="tel:+254700123456" className="w-full sm:w-auto bg-linear-to-r from-[#d3ae4e] to-[#bead5e] text-[#0d0d0c] px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:shadow-[#d3ae4e]/40 transition-all duration-300 text-center font-bold flex items-center justify-center gap-2">
              <FaPhoneVolume /> Call Now
            </a>
          </div>
        </div>
      </div>
    </div>
    
    {/* Google Maps Section */}
    <div className="border-t border-[#184d37]/30 mt-16 pt-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h4 className="text-2xl md:text-3xl font-bold bg-linear-to-r from-[#d3ae4e] to-[#bead5e] bg-clip-text text-transparent mb-4 drop-shadow-xl">
            Find Our Location
          </h4>
          <p className="text-white/80 max-w-2xl mx-auto text-lg">Katani Repen Complex - 4th Floor Room 411, Next to Shell Petrol Station, Mombasa Road</p>
        </div>
        
        {/* Responsive Map + Directions */}
        <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
          {/* Interactive Google Maps */}
          <div className="rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl hover:shadow-[#d3ae4e]/30 border-4 border-[#184d37]/20 hover:border-[#d3ae4e]/50 transition-all duration-700 group">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.308352992899!2d36.9256286!3d-1.3785998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f0ce7aa2120e1%3A0x2905bde1b42e68a!2sREPEN%20Complex!5e0!3m2!1sen!2ske!4v1708289479880!5m2!1sen!2ske"
              width="100%"
              height="320"
              style={{border:0, minHeight: '320px'}}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Katani Repen Complex - West 60 Mwangaza"
              className="w-full h-[320px] md:h-[400px] group-hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
          
          {/* Directions & Info */}
          <div className="space-y-6 text-center md:text-left">
            <a 
              href="https://www.google.com/maps/dir/?api=1&destination=REPEN+Complex+Katani+Mombasa+Road"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-linear-to-r from-[#184d37] via-[#3a4e1e] to-[#184d37] text-white px-8 py-6 rounded-3xl font-bold text-xl shadow-2xl hover:shadow-3xl hover:shadow-[#184d37]/50 hover:scale-105 transition-all duration-500 border border-[#184d37]/30 group/map-btn"
            >
              <LuMapPinned className="inline ml-2 w-6 h-6" />
              Get Directions
            </a>
            <div className="text-white/80 space-y-3 text-lg bg-[#184d37]/20 p-6 rounded-2xl backdrop-blur-sm border border-[#d3ae4e]/20">
              <div className="flex items-center gap-3">
                <span className="text-[#d3ae4e] text-xl"><LucideParkingCircle/></span>
                <span>Ample Free Parking</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#d3ae4e] text-xl"><FaGasPump /></span>
                <span>Next to Shell Petrol Station</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[#d3ae4e] text-xl"><LuClock /></span>
                <span>Mon-Sat: 8AM-6PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    {/* Bottom Bar */}
    <div className="border-t border-[#184d37]/30 mt-12 pt-10 text-center">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/70">
        <p>&copy; {new Date().getFullYear()} West 60 Mwangaza. All rights reserved.</p>
        <div className="flex gap-6 text-[#d3ae4e]/90">
          <a href="#" className="hover:text-[#d3ae4e] transition-colors">Privacy</a>
          <a href="#" className="hover:text-[#d3ae4e] transition-colors">Terms</a>
          <a href="#" className="hover:text-[#d3ae4e] transition-colors">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
