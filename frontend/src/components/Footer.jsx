import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 py-16 relative overflow-hidden">

            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-primary-50 rounded-full blur-3xl opacity-50 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24">

                    <div className="space-y-6">
                        <Link to="/" className="flex items-center space-x-2 shrink-0">
                            <div className="bg-primary-600 p-1.5 rounded-lg text-white shadow-md shadow-primary-600/20">
                                <Calendar size={24} />
                            </div>
                            <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-primary-500">
                                EventSphere
                            </span>
                        </Link>
                        <p className="text-gray-500 leading-relaxed max-w-sm text-sm">
                            Setting the stage for unforgettable moments. Discover the vibe, book the experience, and live the moment.
                        </p>
                        <div className="flex space-x-3">
                            {[Facebook, Twitter, Instagram].map((Icon, idx) => (
                                <a
                                    key={idx}
                                    href="#"
                                    className="p-2.5 bg-gray-50 text-gray-400 rounded-xl hover:bg-primary-50 hover:text-primary-600 transition-all duration-300 border border-gray-100"
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>


                    <div className="space-y-6">
                        <h3 className="text-[10px] font-black text-primary-600 uppercase tracking-[0.2em]">Navigation</h3>
                        <ul className="space-y-3">
                            {['Browse Vibe', 'Get Started', 'Exclusive Perks', 'Partner with Us'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-base font-semibold text-gray-700 hover:text-primary-600 transition-colors duration-200 block">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>


                    <div className="space-y-6">
                        <h3 className="text-[10px] font-black text-primary-600 uppercase tracking-[0.2em]">Access</h3>
                        <div className="space-y-4">
                            <div className="flex items-center space-x-4 group cursor-pointer">
                                <div className="p-2.5 bg-gray-50 text-gray-400 rounded-xl group-hover:bg-primary-50 group-hover:text-primary-600 transition-all duration-300 border border-gray-100">
                                    <Mail size={18} />
                                </div>
                                <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">hello@eventsphere.io</span>
                            </div>
                            <div className="flex items-center space-x-4 group cursor-pointer">
                                <div className="p-2.5 bg-gray-50 text-gray-400 rounded-xl group-hover:bg-primary-50 group-hover:text-primary-600 transition-all duration-300 border border-gray-100">
                                    <Phone size={18} />
                                </div>
                                <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">+1 (VIP) VIBE-ONLY</span>
                            </div>
                            <div className="flex items-center space-x-4 group cursor-pointer">
                                <div className="p-2.5 bg-gray-50 text-gray-400 rounded-xl group-hover:bg-primary-50 group-hover:text-primary-600 transition-all duration-300 border border-gray-100">
                                    <MapPin size={18} />
                                </div>
                                <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">Global HQ, Event Hub</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 font-medium">
                    <p>&copy; {new Date().getFullYear()} EventSphere. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-primary-600 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-primary-600 transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
