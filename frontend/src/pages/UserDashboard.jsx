import { useState, useEffect } from 'react';
import api from '../services/api';
import Card, { CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Calendar, MapPin, CheckCircle, XCircle, Clock, AlertCircle, Ticket as TicketIcon } from 'lucide-react';
import TicketModal from '../components/TicketModal';
import Button from '../components/ui/Button';

const UserDashboard = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [isTicketModalOpen, setIsTicketModalOpen] = useState(false);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                setLoading(true);
                const res = await api.get('/bookings/my-bookings');
                setBookings(res.data);
            } catch (error) {
                console.error('Error fetching bookings:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    const fetchTicket = async (bookingId) => {
        try {
            const res = await api.get(`/tickets/booking/${bookingId}`);
            setSelectedTicket(res.data);
            setIsTicketModalOpen(true);
        } catch (error) {
            console.error('Error fetching ticket:', error);
            alert('Could not load ticket. Please try again later.');
        }
    };

    const getStatusBadge = (status) => {

        switch (status) {
            case 'accepted':
                return (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <CheckCircle size={12} className="mr-1" /> Accepted
                    </span>
                );
            case 'rejected':
                return (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        <XCircle size={12} className="mr-1" /> Rejected
                    </span>
                );
            default:
                return (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        <Clock size={12} className="mr-1" /> Pending
                    </span>
                );
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
    );

    return (
        <div className="container mx-auto p-4 sm:p-6">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">My Dashboard</h1>
                    <p className="text-gray-600 mt-1">Manage your event enrollments and status.</p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Enrollment History</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        {bookings.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Event</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tickets</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Price</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {bookings.map((booking) => (
                                            <tr key={booking._id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="text-sm font-medium text-gray-900">{booking.event?.title || 'Unknown Event'}</div>
                                                    <div className="text-xs text-gray-500 flex items-center mt-1">
                                                        <Calendar size={12} className="mr-1" />
                                                        {booking.event ? new Date(booking.event.date).toLocaleDateString() : '-'}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                    {booking.quantity || 1}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                                                    {booking.totalPrice > 0 ? `₹${booking.totalPrice}` : 'Free'}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    {getStatusBadge(booking.status)}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    {booking.status === 'accepted' && (
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="flex items-center text-xs"
                                                            onClick={() => fetchTicket(booking._id)}
                                                        >
                                                            <TicketIcon size={14} className="mr-1" /> View Ticket
                                                        </Button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="text-center py-12 px-4">
                                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 mb-4">
                                    <AlertCircle className="h-6 w-6 text-gray-400" />
                                </div>
                                <h3 className="text-lg font-medium text-gray-900">No enrollments yet</h3>
                                <p className="mt-1 text-sm text-gray-500">Get started by enrolling in some events!</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            <TicketModal
                isOpen={isTicketModalOpen}
                onClose={() => setIsTicketModalOpen(false)}
                ticket={selectedTicket}
            />
        </div>
    );
};

export default UserDashboard;
