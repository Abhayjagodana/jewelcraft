// frontend/src/client/TrustBadges.tsx
import React, { type JSX } from "react";
import {
    ShieldCheck,
    Truck,
    Repeat,
    MessageCircle,
} from "lucide-react";

interface Badge {
    icon: JSX.Element;
    title: string;
    description: string;
}

const TrustBadges: React.FC = () => {
    const badges: Badge[] = [
        {
            icon: <ShieldCheck size={28} className="text-primary" />,
            title: "Secure Payments",
            description: "SSL encrypted checkout",
        },
        {
            icon: <Truck size={28} className="text-primary" />,
            title: "Free Shipping",
            description: "On orders over $500",
        },
        {
            icon: <Repeat size={28} className="text-primary" />,
            title: "Easy Returns",
            description: "30-day return policy",
        },
        {
            icon: <MessageCircle size={28} className="text-primary" />,
            title: "24/7 Support",
            description: "Expert assistance anytime",
        },
    ];

    return (
        <section className="py-12 bg-orange-50 border-y border-gray-200">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {badges.map((badge, index) => (
                        <div
                            key={index}
                            className="text-center p-5 bg-white rounded-xl shadow hover:shadow-lg transition-shadow duration-300 cursor-default"
                        >
                            <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-orange-100 rounded-full">
                                {badge.icon}
                            </div>
                            <h3 className="text-lg font-semibold text-gray-800 mb-1">
                                {badge.title}
                            </h3>
                            <p className="text-sm text-gray-500">{badge.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustBadges;
