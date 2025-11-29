import FSSAIAnnouncement from "@/components/FSSAIAnnouncement";
import Hero from "@/components/Hero";
import WhyMicrogreens from "@/components/WhyMicrogreens";
import HealthBenefits from "@/components/HealthBenefits";
import Varieties from "@/components/Varieties";
import HowToUse from "@/components/HowToUse";
import WhyAARO from "@/components/WhyAARO";
import Testimonials from "@/components/Testimonials";
import OrderCTA from "@/components/OrderCTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Subscription from "@/components/Subscription";
import Newsletter from "@/components/Newsletter";
import FeaturedProducts from "@/components/FeaturedProducts";

const Index = () => {
  return (
    <div className="min-h-screen">
      <main>
        <FSSAIAnnouncement />
        <Hero />
        <WhyMicrogreens />
        <HealthBenefits />
        <FeaturedProducts />
        <Varieties />
        <HowToUse />
        <WhyAARO />
        <Testimonials />
        <Subscription />
        <Newsletter />
        <OrderCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
