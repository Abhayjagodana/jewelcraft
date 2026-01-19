
import HeroSection from "./Component/Herosection";
import NewsletterSection from "./Component/NewLetterSection";
import Sportlight from "./Component/Sportlight";
import TestimonialsSection from "./Component/TestimonialsSection";
import TrustBadges from "./Component/TrustedBadeg";

function ClientPage() {
    return (
        // <div>

        //     {/* Page Container */}
        //     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        //         <Header />
        //         <HeroSection />
        //         <TrustBadges />
        //         <Sportlight />
        //         <TestimonialsSection />
        //         <NewsletterSection />
        //     </div>
        // </div>
        <div className="bg-orange-50">
            {/* <Header></Header> */}
            <HeroSection />
            <TrustBadges />
            <Sportlight />
            <TestimonialsSection />
            <NewsletterSection />
        </div>

    )
}

export default ClientPage;