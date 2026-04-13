import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import { Calendar, MapPin, Users, ArrowLeft, Clock, Info } from 'lucide-react';

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { showToast } = useToast();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(false);

    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const res = await api.get(`/events/${id}`);
                setEvent(res.data);
            } catch (error) {
                console.error('Error fetching event details:', error);
                showToast('Failed to load event details', 'error');
                navigate('/');
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id, navigate, showToast]);

    const handleEnroll = async () => {
        if (!user) {
            showToast('Please login to enroll in events', 'info');
            navigate('/login');
            return;
        }

        try {
            setEnrolling(true);
            await api.post('/bookings', { eventId: id, quantity });
            showToast('Enrollment request sent successfully!', 'success');

            const res = await api.get(`/events/${id}`);
            setEvent(res.data);
        } catch (error) {
            showToast(error.response?.data?.message || 'Enrollment failed', 'error');
        } finally {
            setEnrolling(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    if (!event) return null;

    const totalPrice = (event.price || 0) * quantity;

    return (
        <div className="bg-gray-50 min-h-screen pb-20">

            <div className="relative h-[60vh] w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent z-10"></div>
                {event.image ? (
                    <img
                        src={event.image.startsWith('http') ? event.image : `http://localhost:5000/${event.image}`}
                        className="w-full h-full object-cover transition-transform duration-1000"
                        alt={event.title}
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary-900 to-gray-900" />
                )}

                <div className="absolute top-6 left-6 z-20">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center space-x-2 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full hover:bg-white/30 transition-all font-medium border border-white/20"
                    >
                        <ArrowLeft size={20} />
                        <span>Back</span>
                    </button>
                </div>

                <div className="absolute bottom-10 left-0 right-0 z-20 px-4 sm:px-6 lg:px-8">
                    <div className="container mx-auto">
                        <span className="inline-block px-3 py-1 rounded-full bg-primary-600 text-white text-xs font-bold uppercase tracking-wider mb-4">
                            {event.category || 'General'}
                        </span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 max-w-4xl tracking-tight">
                            {event.title}
                        </h1>
                        <div className="flex flex-wrap gap-6 text-gray-200">
                            <div className="flex items-center">
                                <Calendar size={20} className="mr-2 text-primary-400" />
                                <span>{new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                            </div>
                            <div className="flex items-center">
                                <MapPin size={20} className="mr-2 text-primary-400" />
                                <span>{event.location}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-30">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-8 overflow-hidden relative">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                                About the Event
                            </h2>
                            <p className="text-gray-600 leading-relaxed text-lg whitespace-pre-line">
                                {event.description}
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 sticky top-24">
                            <div className="mb-6 pb-6 border-b border-gray-100">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-gray-500 font-medium">Availability</span>
                                    <span className={`px-2 py-1 rounded-lg text-xs font-bold uppercase ${event.availableSeats > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        {event.availableSeats > 0 ? 'Seats Available' : 'Sold Out'}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center text-gray-700">
                                        <Users className="mr-3 text-primary-600" size={24} />
                                        <span className="text-3xl font-extrabold">{event.availableSeats}</span>
                                        <span className="text-gray-400 ml-2">/ {event.totalSeats} seats</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6 mb-8">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center text-gray-600">
                                        <Clock size={18} className="mr-3 text-primary-500" />
                                        <span>Price per ticket</span>
                                    </div>
                                    <span className="font-bold text-gray-900">{event.price > 0 ? `₹${event.price}` : 'Free'}</span>
                                </div>

                                {event.availableSeats > 0 && (
                                    <div className="space-y-3">
                                        <label className="block text-sm font-medium text-gray-700">Select Quantity</label>
                                        <div className="flex items-center space-x-4">
                                            <button
                                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                                            >
                                                -
                                            </button>
                                            <span className="text-xl font-bold w-8 text-center">{quantity}</span>
                                            <button
                                                onClick={() => setQuantity(Math.min(event.availableSeats, quantity + 1))}
                                                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                )}

                                <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                                    <span className="text-gray-900 font-bold text-lg">Total Price</span>
                                    <span className="text-2xl font-extrabold text-[#00b207]">{totalPrice > 0 ? `₹${totalPrice}` : 'Free'}</span>
                                </div>
                            </div>

                            {event.availableSeats > 0 ? (
                                <Button
                                    className="w-full py-4 rounded-xl text-lg font-bold shadow-lg shadow-primary-600/20"
                                    onClick={handleEnroll}
                                    isLoading={enrolling}
                                >
                                    {event.price > 0 ? 'Purchase Tickets' : 'Enroll Now'}
                                </Button>
                            ) : (
                                <Button
                                    className="w-full py-4 rounded-xl text-lg font-bold bg-gray-100 text-gray-400 border-none cursor-not-allowed"
                                    disabled
                                >
                                    Event is Full
                                </Button>
                            )}

                            <p className="text-center text-gray-400 text-xs mt-4">
                                Secure your spot before registration closes.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
