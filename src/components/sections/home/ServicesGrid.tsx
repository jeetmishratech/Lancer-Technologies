import { motion } from "framer-motion";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { Target, FileText, Users, Briefcase, MessageSquare, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  { icon: Target, title: "Career Strategy & Planning", description: "Personalized career roadmaps tailored to your goals, skills, and current market opportunities." },
  { icon: FileText, title: "Resume & Profile Optimization", description: "ATS-optimized resumes and compelling LinkedIn profiles that stand out to recruiters." },
  { icon: Users, title: "Technical Mentorship", description: "One-on-one guidance from industry experts with hands-on, real-world experience." },
  { icon: Briefcase, title: "Custom Job Campaigns", description: "Targeted job applications submitted on your behalf with fully personalized materials." },
  { icon: MessageSquare, title: "Interview Preparation", description: "Mock interviews, feedback sessions, and dedicated coaching to build your confidence." },
  { icon: CheckCircle, title: "Offer Review & Onboarding", description: "Expert guidance on evaluating offers, negotiation strategies, and transition support." },
];

const ServicesGrid = () => (
  <section className="section-padding bg-background">
    <div className="container-site">
      <AnimatedSection className="text-center mb-8x">
        <p className="text-small font-semibold text-accent uppercase tracking-wider mb-2x">What We Do</p>
        <h2 className="text-section-heading text-foreground mb-3x">Our Comprehensive Services</h2>
        <p className="text-body text-muted-foreground max-w-2xl mx-auto">
          Your career deserves more than generic support — we tailor every step to your unique story and goals.
        </p>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-grid">
        {services.map((service, i) => (
          <AnimatedSection key={service.title} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -6 }}
              className="bg-card rounded-card p-3x shadow-card hover:shadow-card-hover transition-shadow duration-300 h-full"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-3x">
                <service.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-subheading font-semibold text-foreground mb-2x">{service.title}</h3>
              <p className="text-body text-muted-foreground">{service.description}</p>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>

      <AnimatedSection className="text-center mt-6x">
        <Link to="/our-services" className="text-accent font-semibold hover:underline text-body">
          View All Services →
        </Link>
      </AnimatedSection>
    </div>
  </section>
);

export default ServicesGrid;
