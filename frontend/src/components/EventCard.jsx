import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import Card, { CardTitle, CardContent } from './ui/Card';
import Button from './ui/Button';

const EventCard = ({ event }) => {
    return (
        <Card className="rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group max-w-[320px] w-full bg-white">
            <div className="relative h-48 overflow-hidden">
                <img
                    src={typeof event.image === 'string' && event.image.startsWith('http') ? event.image : `http://localhost:5000/${event.image}`}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-widest text-primary-600 shadow-sm">
                        {event.category || 'General'}
                    </span>
                </div>
            </div>

            <CardContent className="p-6">
                <div className="flex items-center text-gray-500 text-xs font-medium mb-3">
                    <MapPin size={14} className="mr-1 text-primary-500" />
                    <span className="truncate">{event.location}</span>
                </div>

                <h3 className="text-lg font-bold text-slate-800 mb-2 truncate group-hover:text-primary-600 transition-colors">
                    {event.title}
                </h3>

                <p className="text-gray-500 text-sm mb-6 line-clamp-2">
                    {event.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                    <div className="flex flex-col">
                        <span className="text-[8px] uppercase tracking-widest text-[#00b207] font-bold mb-0.5">Price</span>
                        <span className="text-sm font-bold text-slate-900">
                            {event.price > 0 ? `₹${event.price}` : 'Free'}
                        </span>
                    </div>
                </div>

                <Link to={`/events/${event._id}`}>
                    <Button className="w-full justify-between items-center group/btn shadow-sm">
                        View Details
                        <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                </Link>
            </CardContent>
        </Card>
    );
};

export default EventCard;
