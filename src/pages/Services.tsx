import PageHero from "@/components/shared/PageHero";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import servicesImage from "@/assets/services-illustration.png";
import CandidateJourney from "@/components/sections/home/CandidateJourney";

const services = [
  {
    number: "01",
    title: "Strategic Planning",
    intro: "Every tech journey starts with a clear direction. Our strategic career planning is built for tech professionals, career switchers, and early-stage talent who want a real plan.",
    features: [
      { title: "Skill & Interest Discovery", desc: "Deep-dive sessions that decode your experience, passions, and values with an expert who understands your potential." },
      { title: "Market & Role Matching", desc: "We map your profile to current and emerging roles in tech based on hiring trends, growth rates, and personal fit." },
      { title: "Action Blueprint", desc: "A battle-ready plan covering what to learn, how to build proof, when to apply, and what to expect at every stage." },
    ],
  },
  {
    number: "02",
    title: "Resume & Profile Rebranding",
    intro: "Your resume and LinkedIn form your first handshake with recruiters. We turn your profile into a personal brand that positions you for the roles you want.",
    features: [
      { title: "Resume That Converts", desc: "Impact-driven storytelling with measurable outcomes and domain-relevant keywords. ATS optimized and human-attractive." },
      { title: "LinkedIn That Lands Views", desc: "Rewritten headlines, summaries, and work history with recruiter psychology in mind for maximum visibility." },
      { title: "Digital Footprint Alignment", desc: "We align your GitHub, portfolio, and other platforms with the story your resume tells for consistent credibility." },
    ],
  },
  {
    number: "03",
    title: "Technical Guidance & Mentorship",
    intro: "Designed for serious tech candidates who want structured resources, real mock sessions, expert feedback, and live mentorship from industry professionals.",
    features: [
      { title: "Premium Prep Vault", desc: "Role-based learning paths covering system design, algorithms, case studies, SQL, ML, and more — curated to save you time." },
      { title: "1:1 Mentor Matching", desc: "Paired with mentors from top companies matched by skill, role, and seniority — not random assignments." },
      { title: "Live Mock Rounds", desc: "Real mock interviews with detailed dissection of your answers, thought process, and actionable gap analysis." },
    ],
  },
  {
    number: "04",
    title: "Curated Job Application Campaigns",
    intro: "We turn application chaos into a targeted campaign. Every job is shortlisted, every resume version is customized, and every response is tracked.",
    features: [
      { title: "Targeted Role Hunting", desc: "Using premium platforms and manual filtering to find jobs where your profile has a real chance of success." },
      { title: "Application Personalization", desc: "Each resume version is customized based on the job description and company language for maximum relevance." },
      { title: "Progress Dashboard", desc: "Live tracking of applications: what was submitted, what's pending, and what received a response — total transparency." },
    ],
  },
  {
    number: "05",
    title: "Interview Preparation Support",
    intro: "Interviews are communication games. Our team runs real-time mock sessions, battle-tests your stories, and helps you present the best version of yourself.",
    features: [
      { title: "JD Breakdown & Alignment", desc: "We dissect the role to understand what signals interviewers look for and what gaps they may probe." },
      { title: "Customized Interview Mocks", desc: "Behavioral, technical, case, and cross-functional simulations with real-time feedback on your performance." },
      { title: "Post-Mock Analysis", desc: "Detailed breakdowns of strengths, stalls, and actionable frameworks like STAR and GROW tailored to your domain." },
    ],
  },
  {
    number: "06",
    title: "Offer Finalization & Onboarding",
    intro: "The offer is just the beginning. We help you decode offer letters, handle negotiations, and transition smoothly into your next role with full clarity.",
    features: [
      { title: "Offer Review & Benchmarking", desc: "Complete breakdown of fixed, variable, stock, and perks compared against market data for your level and role." },
      { title: "Negotiation Coaching", desc: "Counter-offer strategies, alternative asks, and messaging templates for difficult salary conversations." },
      { title: "Onboarding Support", desc: "Guidance through documentation, background checks, and first-week preparation so nothing catches you off guard." },
    ],
  },
];

const workflowSteps = [
  "Career Planning",
  "Resume Rebranding",
  "Skill Mentorship",
  "Job Campaigns",
  "Interview Prep",
  "Career Success",
];

const Services = () => (
  <>
    <PageHero
      title="Launch Your Tech Career With Expert Guidance"
      subtitle="Step confidently into the future of technology with a trusted partner by your side. From first consultation to final placement, we're with you at every step."
      ctaText="Discover More"
      ctaLink="/contact-us"
      illustration={
        <img
          src={servicesImage}
          alt="Services illustration"
          className="max-w-md w-full drop-shadow-2xl"
          loading="lazy"
        />
      }
    />

    {/* Service Detail Blocks */}
    {services.map((service, idx) => (
      <section
        key={service.number}
        className={`section-padding ${idx % 2 === 0 ? "bg-background" : "bg-muted"}`}
      >
        <div className="container-site">
          <AnimatedSection>
            <div className="mb-6x">
              <h2 className="text-section-heading text-foreground mb-3x">
                <span className="text-muted-foreground/40 mr-2">{service.number}.</span>
                {service.title}
              </h2>
              <p className="text-body text-muted-foreground max-w-3xl">{service.intro}</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-grid">
            {service.features.map((feat, i) => (
              <AnimatedSection key={feat.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="bg-card rounded-card p-3x shadow-card hover:shadow-card-hover transition-all h-full"
                >
                  <h3 className="text-subheading font-semibold text-foreground mb-2x">
                    {feat.title}
                  </h3>
                  <p className="text-body text-muted-foreground">{feat.desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    ))}

    {/* Workflow Timeline */}
    <CandidateJourney title="Your Journey With Us" subtitle="Workflow" />

    {/* CTA */}
    <section className="bg-gradient-to-r from-primary to-accent/90 py-8x md:py-12x">
      <div className="container-site px-2x text-center">
        <AnimatedSection>
          <h2 className="text-section-heading md:text-hero text-primary-foreground font-bold mb-3x">
            Ready to Take the Next Step?
          </h2>
          <p className="text-body md:text-subheading text-primary-foreground/80 mb-6x max-w-2xl mx-auto">
            Book a free consultation and let our experts create a personalized plan for your tech career.
          </p>
          <Link to="/contact-us">
            <Button variant="hero-light" size="auto">
              Contact us
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default Services;
