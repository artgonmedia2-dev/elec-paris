import HeroSection from "@/components/HeroSection";
import TrustBadges from "@/components/TrustBadges";
import StatsCounter from "@/components/StatsCounter";
import ServicesGrid from "@/components/ServicesGrid";
import ServiceAreaMap from "@/components/ServiceAreaMap";
import PricingSection from "@/components/PricingSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import FAQSection from "@/components/FAQSection";
import ContactForm from "@/components/ContactForm";
import CTABanner from "@/components/CTABanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBadges />
      <StatsCounter />
      <ServicesGrid />
      <ServiceAreaMap />
      <PricingSection />
      <WhyChooseUs />
      <Testimonials />
      <FAQSection />
      <ContactForm />
      <CTABanner />
    </>
  );
}
