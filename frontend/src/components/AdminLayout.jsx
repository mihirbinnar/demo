import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Calendar, Users, Menu, X } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

const AdminLayout = ({ children }) => {
    const location = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const menuItems = [
        { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/admin/events', icon: Calendar, label: 'Manage Events' },
        { path: '/admin/bookings', icon: Users, label: 'Enrollments' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">

            <Navbar />

            <div className="flex flex-1 relative">

                <button
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="md:hidden fixed bottom-6 right-6 z-50 p-4 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 transition-all active:scale-95"
                    aria-label="Toggle Sidebar"
                >
                    {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                </button>


                <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 fixed h-[calc(100vh-64px)] top-16 z-30 translate-y-0">
                    <div className="flex-1 overflow-y-auto py-6">
                        <nav className="space-y-1 px-3">
                            {menuItems.map((item) => {
                                const Icon = item.icon;
                                const isActive = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path));
                                return (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        className={`group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${isActive
                                            ? 'bg-primary-50 text-primary-700 shadow-sm'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                            }`}
                                    >
                                        <Icon size={20} className={`mr-3 ${isActive ? 'text-primary-600' : 'text-gray-400 group-hover:text-gray-500'}`} />
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                </aside>


                {isSidebarOpen && (
                    <div className="md:hidden fixed inset-0 z-50 flex">
                        <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
                        <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white shadow-xl animate-in slide-in-from-left duration-300">
                            <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
                                <span className="text-xl font-bold text-gray-900">Admin Menu</span>
                                <button onClick={() => setIsSidebarOpen(false)} className="p-2 rounded-md text-gray-500 hover:bg-gray-100">
                                    <X size={24} />
                                </button>
                            </div>
                            <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                                {menuItems.map((item) => {
                                    const Icon = item.icon;
                                    const isActive = location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path));
                                    return (
                                        <Link
                                            key={item.path}
                                            to={item.path}
                                            onClick={() => setIsSidebarOpen(false)}
                                            className={`flex items-center px-4 py-3 rounded-xl text-base font-medium transition-all ${isActive
                                                ? 'bg-primary-50 text-primary-700'
                                                : 'text-gray-700 hover:bg-gray-50'
                                                }`}
                                        >
                                            <Icon size={22} className="mr-3" />
                                            {item.label}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}


                <main className="flex-1 md:ml-64 p-4 sm:p-6 lg:p-8 overflow-x-hidden min-h-[calc(100vh-64px)] flex flex-col">
                    <div className="max-w-7xl mx-auto w-full flex-grow">
                        {children}
                    </div>

                    <div className="mt-auto pt-12 -mx-4 sm:-mx-6 lg:-mx-8">
                        <Footer />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
