import React from 'react';

const categories = [
    {
        name: 'All',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=200&h=200&fit=crop',
        bgColor: 'bg-slate-50',
        borderColor: 'border-slate-200'
    },
    {
        name: 'Technology',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&h=200&fit=crop',
        bgColor: 'bg-[#f0f9ff]',
        borderColor: 'border-blue-100'
    },
    {
        name: 'Entertainment',
        image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=200&h=200&fit=crop',
        bgColor: 'bg-[#fff1f2]',
        borderColor: 'border-pink-100'
    },
    {
        name: 'Music',
        image: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=200&h=200&fit=crop',
        bgColor: 'bg-[#faf5ff]',
        borderColor: 'border-purple-100'
    },
    {
        name: 'Sports',
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=200&h=200&fit=crop',
        bgColor: 'bg-[#fff7ed]',
        borderColor: 'border-orange-100'
    },
    {
        name: 'Business',
        image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=200&h=200&fit=crop',
        bgColor: 'bg-[#f0fdf4]',
        borderColor: 'border-green-100'
    }
];

const EventCategorySection = ({ onSelectCategory, selectedCategory = 'All' }) => {
    return (
        <section className="py-12 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-xl font-bold text-[#2d3748] mb-8">Shop by Category</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
                    {categories.map((cat) => {
                        const isActive = selectedCategory === cat.name;
                        return (
                            <div
                                key={cat.name}
                                onClick={() => onSelectCategory(cat.name)}
                                className={`${cat.bgColor} rounded-2xl border ${isActive ? 'border-primary-500 ring-2 ring-primary-500/20 shadow-xl' : cat.borderColor} p-6 flex flex-col items-center justify-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer group`}
                            >
                                <div className={`w-24 h-24 rounded-full overflow-hidden mb-4 border-4 ${isActive ? 'border-primary-100' : 'border-white'} shadow-sm group-hover:scale-105 transition-transform duration-300`}>
                                    <img
                                        src={cat.image}
                                        alt={cat.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <span className={`text-sm font-bold ${isActive ? 'text-primary-700' : 'text-[#4a5568]'} tracking-tight`}>{cat.name}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default EventCategorySection;
