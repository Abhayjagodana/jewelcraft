// frontend/src/client/HeroSection.jsx
// import React from "react"

// Icon component, adjust path according to your project
import { MoveRight, Sparkles, ShieldCheck, Truck } from 'lucide-react';


const HeroSection = ({ className = "" }) => {
    return (
        <section className={`relative h-[600px] lg:h-[700px] overflow-hidden ${className}`}>
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1682822902997-8f1187e8ab0a"
                    alt="Elegant gold necklace with diamond pendant displayed on white marble surface with soft natural lighting"
                    className="w-full h-[100%] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent" />
            </div>

            <div className="relative h-full max-w-7xl mx-auto px-5 lg:px-8 flex items-center">
                <div className="max-w-2xl space-y-6">
                    <div className="inline-flex items-center space-x-2 px-4 py-2 bg-yellow-100 rounded-full border border-yellow-200">
                        {/* <Icon name="SparklesIcon" size={16} className="text-yellow-500" /> */}
                        <Sparkles className="text-yellow-500" size={16} />

                        <span className="text-sm font-medium text-yellow-500">New Collection 2026</span>
                    </div>

                    <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                        Handcrafted Elegance for Every Moment
                    </h1>

                    <p className="text-lg text-gray-600 max-w-xl">
                        Discover unique, artisan-made jewelry pieces that tell your story. Each creation is meticulously crafted with passion and precision.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <a
                            href="/catalog"
                            className="inline-flex items-center justify-center px-8 py-4 bg-orange-900 text-white rounded-md font-medium hover:bg-orange-800 transition shadow-md"
                        >
                            <span>Shop Collection</span>
                            <MoveRight className="ml-2" size={20} />

                        </a>

                        <a
                            href="/catalog"
                            className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 border border-gray-300 rounded-md font-medium hover:bg-gray-100"
                        >
                            <span>View Collections</span>
                        </a>
                    </div>

                    <div className="flex items-center space-x-8 pt-6">
                        <div className="flex items-center space-x-2 bg-white/70 px-3 py-1 rounded-md backdrop-blur-sm">
                            <ShieldCheck className="text-green-600" size={20} />
                            <span className="text-sm text-gray-800 font-medium">Lifetime Warranty</span>
                        </div>
                        <div className="flex items-center space-x-2 bg-white/70 px-3 py-1 rounded-md backdrop-blur-sm">
                            <Truck className="text-green-600" size={20} />
                            <span className="text-sm text-gray-800 font-medium">Free Shipping</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
