import React from 'react';
import Modal from './ui/Modal';
import { Calendar, MapPin, User, Ticket as TicketIcon } from 'lucide-react';
import Button from './ui/Button';

const TicketModal = ({ isOpen, onClose, ticket }) => {
    if (!ticket) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Your Event Ticket">
            <div
                className="ticket-container bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 flex flex-col md:flex-row"
            >

                <div className="md:w-1/3 bg-primary-600 relative overflow-hidden flex items-center justify-center p-6 text-white min-h-[200px]">
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
                    <div className="z-10 text-center">
                        <TicketIcon size={48} className="mx-auto mb-2" />
                        <h2 className="text-xl font-bold uppercase tracking-widest">{ticket.event?.title}</h2>
                    </div>

                    <div className="absolute top-1/2 -right-3 w-6 h-6 bg-white rounded-full hidden md:block"></div>
                </div>


                <div className="md:w-2/2 p-6 space-y-4 relative bg-white">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-xs font-bold text-primary-600 uppercase tracking-wider mb-1">Ticket ID</p>
                            <p className="font-mono text-lg font-bold text-gray-900">{ticket.ticketId}</p>
                        </div>

                    </div>

                    <div className="grid grid-cols-1 gap-4 py-4 border-y border-gray-50">
                        <div className="flex items-center text-sm text-gray-600">
                            <User size={16} className="mr-2 text-primary-500" />
                            <span className="font-medium text-gray-900 mr-2">Attendee:</span>
                            {ticket.user?.username}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                            <Calendar size={16} className="mr-2 text-primary-500" />
                            <span className="font-medium text-gray-900 mr-2">Date:</span>
                            {new Date(ticket.event?.date).toLocaleDateString(undefined, {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                            <MapPin size={16} className="mr-2 text-primary-500" />
                            <span className="font-medium text-gray-900 mr-2">Venue:</span>
                            {ticket.event?.location}
                        </div>
                        <div className="flex items-center text-sm text-gray-600 pt-2 border-t border-gray-50 mt-2">
                            <TicketIcon size={16} className="mr-2 text-primary-500" />
                            <span className="font-medium text-gray-900 mr-2">Tickets:</span>
                            {ticket.booking?.quantity || 1}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-6 flex justify-center">
                <Button
                    variant="outline"
                    className="w-full sm:w-auto px-10"
                    onClick={onClose}
                >
                    Close
                </Button>
            </div>
        </Modal>
    );
};

export default TicketModal;
