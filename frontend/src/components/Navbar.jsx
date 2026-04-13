import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSearch } from '../context/SearchContext';
import { Calendar, User, LogOut, LayoutDashboard, Home, Menu, X, Search } from 'lucide-react';
import { useState } from 'react';
import Button from './ui/Button';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { searchQuery, setSearchQuery } = useSearch();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const NavLink = ({ to, children, icon: Icon }) => {
        const isActive = location.pathname === to;
        return (
            <Link
                to={to}
                className={`flex items-center px-3 py-2 rounded-lg transition-all duration-200 group ${isActive
                    ? 'bg-primary-50 text-primary-700 font-medium'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
            >
                {Icon && <Icon size={18} className={`mr-2 ${isActive ? 'text-primary-600' : 'text-gray-400 group-hover:text-gray-600'}`} />}
                {children}
            </Link>
        );
    };

    return (
        <nav className="sticky top-0 z-50 w-full glass border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">

                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-2 shrink-0">
                            <div className="bg-primary-600 p-1.5 rounded-lg text-white">
                                <Calendar size={24} />
                            </div>
                            <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-primary-500">
                                EventSphere
                            </span>
                        </Link>

                        <div className="hidden lg:ml-8 lg:flex lg:space-x-2">
                            <NavLink to="/" icon={Home}>Home</NavLink>
                            {user && (
                                <NavLink
                                    to={user.role === 'admin' ? '/admin' : '/dashboard'}
                                    icon={LayoutDashboard}
                                >
                                    {user.role === 'admin' ? 'Admin Panel' : 'Dashboard'}
                                </NavLink>
                            )}
                        </div>
                    </div>


                    <div className="hidden md:flex items-center space-x-4">
                        {user ? (
                            <div className="flex items-center space-x-4">
                                <div className="hidden xl:flex items-center space-x-2 px-3 py-1.5 bg-gray-50 rounded-full border border-gray-200">
                                    <div className="bg-primary-100 p-1 rounded-full text-primary-600">
                                        <User size={16} />
                                    </div>
                                    <span className="text-sm font-medium text-gray-700">{user.username}</span>
                                    <span className="text-xs px-1.5 py-0.5 rounded-full bg-gray-200 text-gray-600 uppercase tracking-wider font-bold">
                                        {user.role}
                                    </span>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={handleLogout}
                                    className="text-red-500 hover:text-red-600 hover:bg-red-50"
                                >
                                    <LogOut size={18} className="mr-1" /> Logout
                                </Button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-3">
                                <Link to="/login">
                                    <Button variant="ghost">Login</Button>
                                </Link>
                                <Link to="/register">
                                    <Button variant="primary">Get Started</Button>
                                </Link>
                            </div>
                        )}
                    </div>


                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="p-2 rounded-md text-gray-600 hover:bg-gray-100"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>


            {isMobileMenuOpen && (
                <div className="md:hidden glass border-b border-gray-100 animate-in slide-in-from-top-5">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <NavLink to="/" icon={Home}>Home</NavLink>
                        {user && (
                            <NavLink
                                to={user.role === 'admin' ? '/admin' : '/dashboard'}
                                icon={LayoutDashboard}
                            >
                                {user.role === 'admin' ? 'Admin Panel' : 'Dashboard'}
                            </NavLink>
                        )}
                        <div className="border-t border-gray-100 my-2 pt-2">
                            {user ? (
                                <>
                                    <div className="px-3 py-2 flex items-center space-x-2 text-sm text-gray-500">
                                        <User size={16} />
                                        <span>{user.username} ({user.role})</span>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full flex items-center px-3 py-2 rounded-md text-red-500 hover:bg-red-50"
                                    >
                                        <LogOut size={18} className="mr-2" /> Logout
                                    </button>
                                </>
                            ) : (
                                <div className="space-y-2 p-2">
                                    <Link to="/login" className="block w-full">
                                        <Button variant="ghost" className="w-full justify-start">Login</Button>
                                    </Link>
                                    <Link to="/register" className="block w-full">
                                        <Button variant="primary" className="w-full justify-start">Get Started</Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
