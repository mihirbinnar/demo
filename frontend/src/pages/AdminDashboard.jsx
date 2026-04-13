import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Card, { CardContent, CardTitle } from '../components/ui/Card';
import { useToast } from '../components/ui/Toast';
import Modal from '../components/ui/Modal';
import Input from '../components/ui/Input';
import { Plus, Users, Calendar, CheckCircle, Home } from 'lucide-react';

const AdminDashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({ events: 0, bookings: 0, pending: 0 });
    const [recentBookings, setRecentBookings] = useState([]);
    const { showToast } = useToast();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);


    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [location, setLocation] = useState('');
    const [totalSeats, setTotalSeats] = useState('');
    const [image, setImage] = useState(null);

    const [price, setPrice] = useState('0');

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const [eventsRes, bookingsRes] = await Promise.all([
                api.get('/events'),
                api.get('/bookings/requests')
            ]);

            const events = eventsRes.data;
            const bookings = bookingsRes.data;

            setStats({
                events: events.length,
                bookings: bookings.filter(b => b.status === 'accepted').length,
                pending: bookings.filter(b => b.status === 'pending').length
            });
            setRecentBookings(bookings.slice(0, 5));
        } catch (error) {
            console.error(error);
            showToast('Failed to fetch dashboard stats', 'error');
        }
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('date', date);
        formData.append('location', location);
        formData.append('totalSeats', totalSeats);
        formData.append('price', price);
        if (image) formData.append('image', image);

        try {
            await api.post('/events', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setIsModalOpen(false);
            showToast('Event created successfully', 'success');
            fetchStats();

            setTitle(''); setDescription(''); setDate(''); setLocation(''); setTotalSeats(''); setPrice('0'); setImage(null);
        } catch (error) {
            showToast('Failed to create event', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                <Button onClick={() => setIsModalOpen(true)}>
                    <Plus size={18} className="mr-2" /> Quick Add Event
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-none">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-blue-100 font-medium">Total Events</p>
                                <h3 className="text-3xl font-bold mt-1">{stats.events}</h3>
                            </div>
                            <div className="bg-white/20 p-3 rounded-lg">
                                <Calendar size={24} className="text-white" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-none">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-green-100 font-medium">Active Enrollments</p>
                                <h3 className="text-3xl font-bold mt-1">{stats.bookings}</h3>
                            </div>
                            <div className="bg-white/20 p-3 rounded-lg">
                                <CheckCircle size={24} className="text-white" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white border-none">
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-yellow-100 font-medium">Pending Requests</p>
                                <h3 className="text-3xl font-bold mt-1">{stats.pending}</h3>
                            </div>
                            <div className="bg-white/20 p-3 rounded-lg">
                                <Users size={24} className="text-white" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>


            <Card>
                <div className="px-6 py-4 border-b border-gray-100">
                    <CardTitle>Recent Enrollment Requests</CardTitle>
                </div>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Event</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tickets</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {Array.isArray(recentBookings) && recentBookings.map((booking) => (
                                    <tr key={booking?._id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            {booking?.user?.username || 'Unknown'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {booking?.event?.title || 'Deleted Event'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {booking?.quantity || 1}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                                            {booking?.totalPrice > 0 ? `₹${booking?.totalPrice}` : 'Free'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${booking?.status === 'accepted' ? 'bg-green-100 text-green-800' :
                                                booking?.status === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                {booking?.status || 'pending'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {recentBookings.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-4 text-center text-sm text-gray-500">
                                            No recent activity
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Create New Event"
            >
                <form onSubmit={handleCreateEvent} className="space-y-4">
                    <Input
                        label="Event Title"
                        placeholder="e.g. Annual Tech Conference"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        required
                    />

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-500 transition-all min-h-[100px]"
                            placeholder="Detailed description of the event..."
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Date"
                            type="date"
                            value={date}
                            onChange={e => setDate(e.target.value)}
                            required
                        />
                        <Input
                            label="Ticket Price (₹)"
                            type="number"
                            placeholder="0"
                            value={price}
                            onChange={e => setPrice(e.target.value)}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Total Seats"
                            type="number"
                            placeholder="100"
                            value={totalSeats}
                            onChange={e => setTotalSeats(e.target.value)}
                            required
                        />
                        <Input
                            label="Location"
                            placeholder="e.g. New York Convention Center"
                            value={location}
                            onChange={e => setLocation(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Event Image</label>
                        <input
                            type="file"
                            className="w-full text-sm text-gray-500
                                file:mr-4 file:py-2 file:px-4
                                file:rounded-full file:border-0
                                file:text-sm file:font-semibold
                                file:bg-primary-50 file:text-primary-700
                                hover:file:bg-primary-100
                            "
                            onChange={e => setImage(e.target.files[0])}
                            accept="image/*"
                        />
                    </div>

                    <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100 mt-6">
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => setIsModalOpen(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            isLoading={loading}
                        >
                            Create Event
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default AdminDashboard;
