import HeroSection from "@/components/sections/home/HeroSection";
import ServicesGrid from "@/components/sections/home/ServicesGrid";
import StatsSection from "@/components/sections/home/StatsSection";
import TestimonialsSlider from "@/components/sections/home/TestimonialsSlider";
import CandidateJourney from "@/components/sections/home/CandidateJourney";
import FaqSection from "@/components/sections/home/FaqSection";
import CtaBanner from "@/components/sections/home/CtaBanner";
import ContactFormSection from "@/components/sections/home/ContactFormSection";

const Index = () => (
  <>
    <HeroSection />
    <ServicesGrid />
    <StatsSection />
    <TestimonialsSlider />
    <CandidateJourney />
    <FaqSection />
    <CtaBanner />
    {/* <ContactFormSection /> */}
  </>
);

export default Index;
