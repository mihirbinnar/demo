import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useSearch } from '../context/SearchContext';
import Button from '../components/ui/Button';
import EventCard from '../components/EventCard';
import EventCategorySection from '../components/EventCategorySection';
import { useToast } from '../components/ui/Toast';
import { ArrowRight, Search, Play } from 'lucide-react';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const { user } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const { searchQuery, setSearchQuery } = useSearch();

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            setLoading(true);
            const res = await api.get('/events');
            const allEvents = Array.isArray(res.data) ? res.data : [];
            setEvents(allEvents);
        } catch (error) {
            console.error('Error fetching events:', error);
            showToast('Failed to load events', 'error');
        } finally {
            setLoading(false);
        }
    };

    const handleCategorySelect = (category) => {
        setSelectedCategory(category);
        const element = document.getElementById('events-section');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const displayEvents = events.filter(event => {
        const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
        const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            event.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="bg-white min-h-screen pb-20">

            <div className="relative h-[80vh] w-full flex flex-col items-center justify-center overflow-hidden bg-slate-900">

                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1600&q=80"
                        className="w-full h-full object-cover opacity-30 mix-blend-overlay blur-[1px]"
                        alt="Background"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900/60 to-white"></div>
                </div>

                <div className="relative z-10 container mx-auto px-4 text-center max-w-5xl">
                    <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-bold uppercase tracking-widest mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-400"></span>
                        </span>
                        <span>Exploring the best events near you</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-none tracking-tight">
                        Discover <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-primary-200">Experiences</span>
                    </h1>

                    <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium">
                        Step into a world of vibrant energy. EventSphere brings you the most exclusive concerts, festivals, and unforgettable gatherings.
                    </p>

                    <div className="relative max-w-2xl mx-auto w-full group animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
                        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-slate-900">
                            <Search size={22} className="text-gray-400 group-focus-within:text-primary-500 transition-colors" />
                        </div>
                        <input
                            type="text"
                            placeholder="Find your next vibe..."
                            className="w-full pl-16 pr-8 py-5 bg-white border border-gray-200 rounded-3xl text-slate-900 placeholder-gray-400 focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all shadow-xl text-lg"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <EventCategorySection
                onSelectCategory={handleCategorySelect}
                selectedCategory={selectedCategory}
            />


            <div id="events-section" className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
                <div className="flex items-center justify-between mb-8 mt-12">
                    <h2 className="text-2xl font-bold text-slate-800">
                        {selectedCategory === 'All' ? 'Upcoming Events' : `${selectedCategory} Events`}
                    </h2>
                    {selectedCategory !== 'All' && (
                        <button
                            onClick={() => setSelectedCategory('All')}
                            className="text-primary-600 font-semibold text-sm hover:underline"
                        >
                            View All
                        </button>
                    )}
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
                    </div>
                ) : (
                    <div className="min-h-[400px]">
                        {displayEvents.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center max-w-7xl mx-auto">
                                {displayEvents.map((event) => (
                                    <EventCard key={event._id} event={event} />
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-500">
                                <Search size={48} className="text-gray-300 mb-4" />
                                <h3 className="text-xl font-bold text-slate-800">No events found</h3>
                                <p className="text-slate-500">Try adjusting your search or category filters.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
