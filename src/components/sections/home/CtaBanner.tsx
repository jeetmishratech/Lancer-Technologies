import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedSection from "@/components/shared/AnimatedSection";

const CtaBanner = () => (
  <section className="bg-gradient-to-r from-primary to-accent/90 py-8x md:py-12x relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
    <div className="container-site px-2x text-center relative z-10">
      <AnimatedSection>
        <h2 className="text-section-heading md:text-hero text-primary-foreground font-bold mb-3x">
          Ready to Launch Your Career?
        </h2>
        <p className="text-body md:text-subheading text-primary-foreground/80 mb-6x max-w-2xl mx-auto">
          Join hundreds of professionals who have accelerated their tech careers with our expert guidance and mentorship.
        </p>
        <Link to="/contact-us">
          <Button variant="hero-light" size="auto">
            Get Started Today
            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
      </AnimatedSection>
    </div>
  </section>
);

export default CtaBanner;
