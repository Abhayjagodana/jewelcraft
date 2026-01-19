'use client';

import { useState, useEffect } from 'react';
import { Mail, Loader2, Check, Bell, Gift } from 'lucide-react';

const NewsletterSection = () => {
    const [isHydrated, setIsHydrated] = useState(false);
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        setIsHydrated(true);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!isHydrated || !email.trim()) return;

        setIsSubmitting(true);

        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            setEmail('');

            setTimeout(() => {
                setIsSuccess(false);
            }, 3000);
        }, 1000);
    };

    return (
        <section className="py-16 lg:py-24 bg-amber-800 text-white">
            <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 bg-amber-900 rounded-full">
                    {/* <Icon name="EnvelopeIcon" size={32} className="text-primary-foreground" variant="solid" /> */}
                    <Mail size={32} className="text-primary-foreground" />
                </div>

                <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">
                    Join Our Exclusive Community
                </h2>

                <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                    Subscribe to receive early access to new collections, special offers, and jewelry care tips from our master artisans
                </p>

                <form onSubmit={handleSubmit} className="max-w-md mx-auto">
                    <div className="flex flex-col sm:flex-row gap-3">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email address"
                            required
                            disabled={isSubmitting || isSuccess}
                            className="flex-1 h-12 px-4 bg-white text-black rounded-md placeholder:text-muted-foreground transition-smooth focus:outline-none focus:ring-2 focus:ring-primary-foreground focus:ring-offset-2 focus:ring-offset-primary disabled:opacity-50"
                        />
                        <button
                            type="submit"
                            disabled={isSubmitting || isSuccess || !email.trim()}
                            className="h-12 px-6 bg-yellow-500 text-white-200 rounded-md font-medium transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2 focus:ring-offset-primary disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                        >
                            {isSubmitting ? (
                                <Loader2 size={20} className="animate-spin mx-auto text-white" />
                            ) : isSuccess ? (
                                <span className="flex items-center text-white">
                                    <Check size={20} className="mr-2" />
                                    Subscribed!
                                </span>
                            ) : (
                                "Subscribe"
                            )}
                        </button>

                    </div>
                </form>

                <p className="text-sm opacity-75 mt-4 caption">
                    By subscribing, you agree to receive marketing emails. Unsubscribe anytime.
                </p>

                <div className="flex items-center justify-center space-x-6 mt-8 pt-8 border-t border-primary-foreground/20">
                    <div className="flex items-center space-x-2">
                        {/* <Icon name="GiftIcon" size={20} className="opacity-75" /> */}
                        <Gift size={20} className="opacity-75" />
                        <span className="text-sm opacity-90">10% off first order</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        {/* <Icon name="BellIcon" size={20} className="opacity-75" /> */}
                        <Bell size={20} className="opacity-75" />
                        <span className="text-sm opacity-90">Early access to sales</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NewsletterSection;