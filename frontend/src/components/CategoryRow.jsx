import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import EventCard from './EventCard';

const CategoryRow = ({ title, events, onEnroll }) => {
    const rowRef = useRef(null);

    const scroll = (direction) => {
        if (rowRef.current) {
            const { current } = rowRef;
            const scrollAmount = direction === 'left' ? -350 : 350;
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <div className="mb-14 relative group">
            <h2 className="text-xl font-bold mb-6 text-[#2d3748] flex items-center">
                {title}
                <span className="ml-2 text-sm font-medium text-gray-400">
                    ({events.length})
                </span>
            </h2>

            <div className="relative group">
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0 ml-2"
                >
                    <ChevronLeft size={24} />
                </button>

                <div
                    ref={rowRef}
                    className="flex overflow-x-auto gap-6 pb-6 px-4 sm:px-6 lg:px-8 scrollbar-hide scroll-smooth snap-x snap-mandatory"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {events.map((event) => (
                        <div key={event._id} className="min-w-[170px] md:min-w-[200px] flex-shrink-0 snap-center">
                            <EventCard event={event} />
                        </div>
                    ))}
                </div>

                <button
                    onClick={() => scroll('right')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity mr-2"
                >
                    <ChevronRight size={24} />
                </button>
            </div>
        </div>
    );
};

export default CategoryRow;
