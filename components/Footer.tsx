import React from 'react';
import { Heart, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { APP_NAME, BKASH_NUMBER } from '../constants';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8" id="contact">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-4 text-white">
              <div className="bg-brand-600 p-1.5 rounded-full">
                <Heart size={20} fill="currentColor" />
              </div>
              <span className="font-bold text-xl">{APP_NAME}</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Empowering communities and saving lives through direct, transparent, and international standard charity operations.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-brand-400 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-brand-400 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-brand-400 transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-brand-400 transition-colors">About Us</a></li>
              <li><a href="#campaigns" className="hover:text-brand-400 transition-colors">Our Campaigns</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Volunteer</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-4">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin size={18} className="text-brand-500 shrink-0" />
                <span>123 Charity Lane, Dhaka, Bangladesh</span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="text-brand-500 shrink-0" />
                <span>{BKASH_NUMBER}</span>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="text-brand-500 shrink-0" />
                <span>help@{APP_NAME.toLowerCase().replace(/\s/g, '')}.org</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-4">Newsletter</h4>
            <p className="text-sm text-gray-400 mb-4">Subscribe to get updates on our latest campaigns.</p>
            <form className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-brand-500 text-sm"
              />
              <button className="bg-brand-600 hover:bg-brand-700 text-white py-2 rounded-lg text-sm font-semibold transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;