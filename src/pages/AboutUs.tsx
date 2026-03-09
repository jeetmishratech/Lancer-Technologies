import PageHero from "@/components/shared/PageHero";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Linkedin, Zap, Heart, Target, Award } from "lucide-react";
import { Link } from "react-router-dom";

const team = [
  { name: "John Smith", role: "Founder / CEO", initials: "JS" },
  { name: "Sarah Johnson", role: "Chief Operating Officer", initials: "SJ" },
  { name: "Michael Chen", role: "Chief Vision Officer", initials: "MC" },
  { name: "Emily Davis", role: "Career Advisor Manager", initials: "ED" },
  { name: "Robert Wilson", role: "Career Support Manager", initials: "RW" },
];

const philosophy = [
  { icon: Zap, title: "Action Over Waiting", description: "Our team actively finds and applies to jobs for you every day, with a strategy aligned to your profile and goals." },
  { icon: Heart, title: "Real Preparation, Real People", description: "You'll be trained by experienced professionals who understand the market — with real feedback and targeted prep." },
  { icon: Target, title: "Selective, Not Mass Enrollments", description: "We carefully choose serious candidates and commit to them with full focus and support from start to finish." },
  { icon: Award, title: "Result-Driven Partnership", description: "We align with your goals and don't stop until you're placed in a job that truly fits your vision." },
];

const servicePreview = [
  { title: "Resume Personalization", description: "Tailored resumes and LinkedIn profiles for each opportunity, highlighting your strengths for maximum impact." },
  { title: "Technical Mentorship", description: "Real industry experts coach you on interview prep, coding challenges, and career strategy." },
  { title: "Human-Led Job Marketing", description: "Seasoned recruiters actively network on your behalf, recommending you to hiring managers directly." },
  { title: "End-to-End Support", description: "From your first consultation to your first day on the job, we're with you at every milestone." },
];

const AboutUs = () => (
  <>
    <PageHero
      title="Careers Accelerated For Seekers, By Experts"
      subtitle="We believe no one should struggle alone while chasing the right opportunity. Our team is here to guide you every step of the way."
      ctaText="Get In Touch"
      ctaLink="/contact-us"
    />

    {/* Our Story */}
    <section className="section-padding bg-background">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-grid items-center">
          <AnimatedSection>
            <p className="text-small font-semibold text-accent uppercase tracking-wider mb-2x">Our Story</p>
            <h2 className="text-section-heading text-foreground mb-4x">How We Got Started</h2>
            <p className="text-body text-muted-foreground mb-3x">
              Lancer Technologies was founded with a simple mission: make career-building personal again. After watching countless talented graduates and international professionals miss out on opportunities — not because they lacked potential, but because the system lacked personalization — we knew it was time for a change.
            </p>
            <p className="text-body text-muted-foreground">
              We came together as a team of passionate professionals with one goal: empower the next generation to build meaningful careers. Our journey started with a shared belief that success should be accessible, not accidental. We focus on hands-on guidance, customized applications, and real mentorship that moves the needle.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.2} className="grid grid-cols-2 gap-3x">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-[4/5] rounded-card bg-gradient-to-br from-accent/20 to-secondary/20 flex items-center justify-center">
                <span className="text-accent/40 text-4xl font-bold">{i}</span>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="section-padding bg-muted">
      <div className="container-site">
        <AnimatedSection className="text-center mb-8x">
          <p className="text-small font-semibold text-accent uppercase tracking-wider mb-2x">Our Team</p>
          <h2 className="text-section-heading text-foreground">Meet The People Behind Lancer Technologies</h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-grid">
          {team.map((member, i) => (
            <AnimatedSection key={member.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="bg-card rounded-card shadow-card overflow-hidden group"
              >
                <div className="aspect-[3/4] bg-gradient-to-br from-primary/80 to-accent/60 flex items-center justify-center relative">
                  <span className="text-primary-foreground text-6xl font-bold opacity-30">{member.initials}</span>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/90 to-transparent p-3x">
                    <h3 className="text-subheading font-bold text-primary-foreground">{member.name}</h3>
                    <p className="text-small text-primary-foreground/80">{member.role}</p>
                  </div>
                </div>
                <div className="p-3x flex items-center justify-between">
                  <p className="text-small text-muted-foreground">View Profile</p>
                  <Linkedin className="w-5 h-5 text-accent cursor-pointer hover:scale-110 transition-transform" />
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Why It Works */}
    <section className="section-padding bg-background">
      <div className="container-site max-w-4xl">
        <AnimatedSection className="text-center">
          <p className="text-small font-semibold text-accent uppercase tracking-wider mb-2x">Why It Works</p>
          <h2 className="text-section-heading text-foreground mb-4x">Because We Build Careers, Not Just Connections</h2>
          <p className="text-body text-muted-foreground mb-3x">
            At Lancer Technologies, we focus on precision, not volume. While most candidates get lost in the noise of endless job boards, we work behind the scenes — identifying real opportunities, pitching your profile to the right people, and preparing you to own the room when it matters most.
          </p>
          <p className="text-body text-muted-foreground">
            We&apos;ve seen international grads land stable offers, freshers beat competition with confidence, and mid-career professionals find roles that actually fit. It all comes down to our hands-on approach and refusal to treat your job search like a numbers game.
          </p>
        </AnimatedSection>
      </div>
    </section>

    {/* Philosophy */}
    <section className="section-padding bg-muted">
      <div className="container-site">
        <AnimatedSection className="text-center mb-8x">
          <p className="text-small font-semibold text-accent uppercase tracking-wider mb-2x">Our Philosophy</p>
          <h2 className="text-section-heading text-foreground">Core Values That Drive Results</h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-grid">
          {philosophy.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-card rounded-card p-4x shadow-card flex gap-3x"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <h3 className="text-subheading font-semibold text-foreground mb-1x">{item.title}</h3>
                  <p className="text-body text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* What We Do */}
    <section className="section-padding bg-background">
      <div className="container-site">
        <AnimatedSection className="text-center mb-8x">
          <p className="text-small font-semibold text-accent uppercase tracking-wider mb-2x">Services</p>
          <h2 className="text-section-heading text-foreground">What We Do</h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-grid">
          {servicePreview.map((svc, i) => (
            <AnimatedSection key={svc.title} delay={i * 0.1}>
              <div className="bg-card rounded-card p-4x shadow-card hover:shadow-card-hover transition-shadow">
                <h3 className="text-subheading font-semibold text-foreground mb-2x">{svc.title}</h3>
                <p className="text-body text-muted-foreground">{svc.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
        <AnimatedSection className="text-center mt-6x">
          <Link to="/our-services">
            <Button variant="cta" size="auto">
              View All Services
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </AnimatedSection>
      </div>
    </section>

    {/* CTA */}
    <section className="bg-gradient-to-r from-primary to-accent/90 py-8x md:py-12x">
      <div className="container-site px-2x text-center">
        <AnimatedSection>
          <h2 className="text-section-heading md:text-hero text-primary-foreground font-bold mb-3x">
            Building Real Careers Through Personal Guidance
          </h2>
          <p className="text-body md:text-subheading text-primary-foreground/80 mb-6x max-w-2xl mx-auto">
            We help job seekers take confident steps toward their future by offering personalized career services crafted by real people who care.
          </p>
          <Link to="/contact-us">
            <Button variant="hero-light" size="auto">
              Learn More
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default AboutUs;
