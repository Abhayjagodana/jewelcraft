import React, { useState, useEffect } from "react";
import {
    Star,
    ChevronLeft,
    ChevronRight,
    BadgeCheck,
    UsersRound,
} from "lucide-react";

interface Testimonial {
    id: number;
    name: string;
    role: string;
    image: string;
    alt: string;
    rating: number;
    text: string;
    product: string;
}

const TestimonialsSection: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const testimonials: Testimonial[] = [
        {
            id: 1,
            name: "Sarah Mitchell",
            role: "Jewelry Enthusiast",
            image:
                "https://img.rocket.new/generatedImages/rocket_gen_img_13fd90a86-1763294635574.png",
            alt: "Professional woman with brown hair smiling at camera",
            rating: 5,
            text:
                "The craftsmanship is absolutely stunning! I purchased the Eternal Rose Gold Ring and it exceeded all my expectations.",
            product: "Eternal Rose Gold Ring",
        },
        {
            id: 2,
            name: "Michael Chen",
            role: "Gift Buyer",
            image:
                "https://img.rocket.new/generatedImages/rocket_gen_img_1d695592f-1763292764192.png",
            alt: "Asian man in business casual attire smiling outdoors",
            rating: 5,
            text:
                "Bought the Moonlight Pearl Necklace for my wife's anniversary. She was thrilled! Packaging was elegant and the piece breathtaking.",
            product: "Moonlight Pearl Necklace",
        },
        {
            id: 3,
            name: "Emily Rodriguez",
            role: "Fashion Designer",
            image:
                "https://img.rocket.new/generatedImages/rocket_gen_img_1f225624a-1763293838525.png",
            alt: "Hispanic woman with long dark hair smiling",
            rating: 5,
            text:
                "As a designer, I appreciate true artistry. JewelCraft's pieces are museum-quality. The Sapphire Halo Ring is my signature piece.",
            product: "Sapphire Halo Ring",
        },
    ];

    const nextTestimonial = () =>
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
    const prevTestimonial = () =>
        setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    const goToTestimonial = (index: number) => setActiveIndex(index);

    return (
        <section className="py-16 lg:py-24 bg-background">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
                {/* Heading */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
                        What Our Customers Say
                    </h2>
                    <p className="text-lg text-muted max-w-2xl mx-auto">
                        Join thousands of satisfied customers who trust JewelCraft for their special moments
                    </p>
                </div>

                {/* Testimonial Card */}
                <div className="relative max-w-4xl mx-auto">
                    <div className="bg-card rounded-lg border border-border p-8 lg:p-12 shadow-warm-md">
                        <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-6 lg:space-y-0 lg:space-x-8">
                            <div className="flex-shrink-0">
                                <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-full overflow-hidden border-4 border-secondary/20">
                                    <img
                                        src={testimonials[activeIndex].image}
                                        alt={testimonials[activeIndex].alt}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>

                            <div className="flex-1 text-center lg:text-left">
                                {/* Rating */}
                                <div className="flex justify-center lg:justify-start mb-4 space-x-1">
                                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                                        <Star key={i} className="text-secondary" size={20} />
                                    ))}
                                </div>

                                {/* Quote */}
                                <blockquote className="text-lg text-foreground mb-6 leading-relaxed">
                                    "{testimonials[activeIndex].text}"
                                </blockquote>

                                {/* Customer Info */}
                                <div className="space-y-1">
                                    <p className="text-base font-heading font-semibold text-foreground">
                                        {testimonials[activeIndex].name}
                                    </p>
                                    <p className="text-sm text-muted caption">
                                        {testimonials[activeIndex].role}
                                    </p>
                                    <p className="text-sm text-primary font-medium">
                                        Purchased: {testimonials[activeIndex].product}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-center space-x-4 mt-8">
                        <button
                            onClick={prevTestimonial}
                            className="p-3 bg-card text-foreground border border-border rounded-full hover:bg-muted transition"
                        >
                            <ChevronLeft size={20} />
                        </button>

                        <div className="flex items-center space-x-2">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => goToTestimonial(i)}
                                    className={`w-2 h-2 rounded-full transition-all ${i === activeIndex ? "bg-primary w-8" : "bg-border hover:bg-muted"
                                        }`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={nextTestimonial}
                            className="p-3 bg-card text-foreground border border-border rounded-full hover:bg-muted transition"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-center">
                        <div>
                            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-orange-100 rounded-full">
                                <UsersRound size={32} className="text-red-900 fill" />
                            </div>
                            <p className="text-3xl font-heading font-bold text-foreground mb-2">
                                10,000+
                            </p>
                            <p className="text-sm text-muted caption">Happy Customers</p>
                        </div>


                        <div className="text-center">
                            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-yellow-100 rounded-full">
                                <Star
                                    size={32}
                                    className="text-yellow-500 fill-yellow-500"
                                />
                            </div>

                            <p className="text-3xl font-heading font-bold text-foreground mb-2">
                                4.9/5.0
                            </p>

                            <p className="text-sm text-muted caption">Average Rating</p>
                        </div>


                        <div className="text-center">
                            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full">
                                <BadgeCheck
                                    size={32}
                                    className="text-white fill-green-600"
                                />
                            </div>

                            <p className="text-3xl font-heading font-bold text-foreground mb-2">
                                100%
                            </p>

                            <p className="text-sm text-muted caption">
                                Satisfaction Guarantee
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
