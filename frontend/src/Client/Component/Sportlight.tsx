import React from "react";
import { Link } from "react-router-dom";
import {
    Sparkles,
    Hand,
    ShieldCheck,
    Heart,
    ArrowRight,
    Star,
} from "lucide-react";

function Spotlight() {
    return (
        <section className="py-16 lg:py-24 bg-muted/30">
            <div className="max-w-7xl mx-auto px-5 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <div className="order-2 lg:order-1">
                        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-orange-200 rounded-full border border-secondary/30 mb-6">
                            <Sparkles size={16} className="text-secondary" />
                            <span className="text-sm font-medium text-secondary caption ">
                                Artisan Spotlight
                            </span>
                        </div>

                        <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-6">
                            Meet Our Master Craftspeople
                        </h2>

                        <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                            Each piece in our collection is handcrafted by skilled artisans with
                            decades of experience. Our master jewelers combine traditional
                            techniques with contemporary design to create timeless pieces that
                            tell a story.
                        </p>

                        {/* Features */}
                        <div className="space-y-4 mb-8">
                            {/* Feature 1 */}
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                                    <Hand size={24} className="text-red-900" />
                                </div>
                                <div>
                                    <h3 className="text-base font-heading font-semibold text-2xl mb-1">
                                        Handcrafted Excellence
                                    </h3>
                                    <p className="text-sm text-muted-foreground caption">
                                        Every piece is meticulously crafted by hand, ensuring unique
                                        character and superior quality
                                    </p>
                                </div>
                            </div>

                            {/* Feature 2 */}
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                                    <ShieldCheck size={24} className="text-yellow-700" />
                                </div>
                                <div>
                                    <h3 className="text-base font-heading font-semibold text-foreground mb-1">
                                        Quality Guaranteed
                                    </h3>
                                    <p className="text-sm text-muted-foreground caption">
                                        We use only ethically sourced materials and provide lifetime
                                        warranty on all pieces
                                    </p>
                                </div>
                            </div>

                            {/* Feature 3 */}
                            <div className="flex items-start space-x-4">
                                <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                                    <Heart size={24} className="text-orange-300" />
                                </div>
                                <div>
                                    <h3 className="text-base font-heading font-semibold text-foreground mb-1">
                                        Made with Passion
                                    </h3>
                                    <p className="text-sm text-muted-foreground caption">
                                        Our artisans pour their heart into every creation, making each
                                        piece truly special
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* About Link */}
                        <Link
                            to="/about"
                            className="inline-flex items-center px-6 py-3 bg-orange-900 text-white rounded-lg font-medium transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                        >
                            <span>Learn More About Us</span>
                            <ArrowRight size={16} className="ml-2" />
                        </Link>
                    </div>

                    {/* Image Content */}
                    <div className="order-1 lg:order-2 relative">
                        <div className="aspect-[4/5] rounded-lg overflow-hidden shadow-warm-lg">
                            <img
                                src="https://img.rocket.new/generatedImages/rocket_gen_img_120c86363-1766598118134.png"
                                alt="Skilled artisan jeweler carefully crafting gold ring with precision tools in well-lit workshop"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Profile Card */}
                        <div className="absolute -bottom-6 -left-6 bg-white rounded-md border border-border p-6 shadow-warm-lg max-w-xs">
                            <div className="flex items-center space-x-4">
                                <div className="flex-shrink-0 w-16 h-16 rounded-full overflow-hidden border-2 border-secondary">
                                    <img
                                        src="https://img.rocket.new/generatedImages/rocket_gen_img_1f46632fd-1766764996427.png"
                                        alt="Portrait of master jeweler with gray hair and warm smile in workshop"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <p className="text-base font-heading font-semibold text-foreground">
                                        Marcus Rivera
                                    </p>
                                    <p className="text-sm text-muted-foreground caption">
                                        Master Jeweler
                                    </p>
                                    <div className="flex items-center space-x-1 mt-1">
                                        <Star size={14} className="text-yellow-700" />
                                        <span className="text-xs text-muted-foreground caption">
                                            35 Years Experience
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Spotlight;
