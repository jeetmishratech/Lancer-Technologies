import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-illustration-new.png";

const HeroSection = () => (
  <section className="relative bg-gradient-to-br from-primary via-primary/95 to-accent/70 overflow-hidden">
    <div className="absolute top-10 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
    <div className="absolute bottom-10 left-10 w-56 h-56 bg-secondary/10 rounded-full blur-3xl" />

    <div className="container-site section-padding relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-grid items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-hero-mobile md:text-hero text-primary-foreground mb-3x leading-tight">
            Accelerate Your Tech & Non-Tech Career <br className="hidden lg:block" />
            In The United States
          </h1>
          <p className="text-body md:text-subheading text-primary-foreground/80 mb-6x max-w-lg">
            We connect skilled professionals with leading technology companies, providing personalized guidance every step of the way.
          </p>
          <Link to="/contact-us">
            <Button variant="hero" size="auto">
              Get Started
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex justify-center lg:justify-end mt-8x lg:mt-0"
        >
          <img 
            src={heroImage} 
            alt="Tech and Non-Tech Career growth illustration" 
            className="w-full max-w-[280px] sm:max-w-sm md:max-w-md lg:max-w-lg drop-shadow-2xl object-contain hover:scale-105 transition-transform duration-500" 
            loading="lazy" 
          />
        </motion.div>
      </div>
    </div>
  </section>
);

export default HeroSection;
