import AnimatedSection from "@/components/shared/AnimatedSection";
import { motion } from "framer-motion";
import { Target, FileText, Users, Briefcase, MessageSquare, Award } from "lucide-react";

const steps = [
  { icon: Target, label: "Career Planning", step: "01" },
  { icon: FileText, label: "Resume Rebranding", step: "02" },
  { icon: Users, label: "Skill Mentorship", step: "03" },
  { icon: Briefcase, label: "Job Campaigns", step: "04" },
  { icon: MessageSquare, label: "Interview Prep", step: "05" },
  { icon: Award, label: "Career Success", step: "06" },
];

interface CandidateJourneyProps {
  title?: string;
  subtitle?: string;
}

const CandidateJourney = ({ title = "Candidate Journey With Us", subtitle = "Your Path" }: CandidateJourneyProps) => (
  <section className="section-padding bg-background">
    <div className="container-site">
      <AnimatedSection className="text-center mb-8x">
        <p className="text-small font-semibold text-accent uppercase tracking-wider mb-2x">{subtitle}</p>
        <h2 className="text-section-heading text-foreground">{title}</h2>
      </AnimatedSection>

      {/* Desktop horizontal */}
      <div className="hidden md:flex items-start justify-between relative">
        <div className="absolute top-8 left-[8%] right-[8%] h-0.5 bg-border z-0" />
        {steps.map((step, i) => (
          <AnimatedSection
            key={step.label}
            delay={i * 0.15}
            className="relative z-10 flex flex-col items-center flex-1"
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-16 h-16 rounded-full bg-accent flex items-center justify-center shadow-card mb-2x cursor-default"
            >
              <step.icon className="w-7 h-7 text-accent-foreground" />
            </motion.div>
            <p className="text-small text-muted-foreground mb-1">{step.step}</p>
            <p className="text-small font-medium text-foreground text-center max-w-[100px]">
              {step.label}
            </p>
          </AnimatedSection>
        ))}
      </div>

      {/* Mobile vertical */}
      <div className="md:hidden flex flex-col gap-4x relative">
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border z-0" />
        {steps.map((step, i) => (
          <AnimatedSection
            key={step.label}
            delay={i * 0.1}
            className="flex items-center gap-3x relative z-10"
          >
            <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
              <step.icon className="w-5 h-5 text-accent-foreground" />
            </div>
            <div>
              <p className="text-small text-muted-foreground">{step.step}</p>
              <p className="text-body font-medium text-foreground">{step.label}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default CandidateJourney;
