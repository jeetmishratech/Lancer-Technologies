import { useState } from "react";
import PageHero from "@/components/shared/PageHero";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";

const contactCards = [
  {
    icon: MapPin,
    title: "Location",
    subtitle: "Visit our office",
    details: ["123 Business Avenue", "New York, NY 10001"],
  },
  {
    icon: Mail,
    title: "Email Address",
    subtitle: "Send us a message",
    details: ["hello@lancertechnologies.com"],
  },
  {
    icon: Phone,
    title: "Phone Number",
    subtitle: "Give us a call",
    details: ["+1 (555) 123-4567"],
  },
];

const offices = [
  { city: "New York", address: "123 Business Avenue, NY 10001", type: "Headquarters" },
  { city: "San Francisco", address: "456 Tech Blvd, CA 94105", type: "West Coast Office" },
  { city: "Chicago", address: "789 Career Lane, IL 60601", type: "Midwest Office" },
];

const ContactUs = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", formData);
  };

  return (
    <>
      <PageHero
        title="Find Us With Our Updated Contact Options"
        subtitle="Discover our new and improved ways to get in touch. Explore our updated contact options and let's start a conversation today."
        ctaText="Start Now"
        ctaLink="#contact-form"
      />

      {/* Contact Info Cards */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <AnimatedSection className="text-center mb-8x">
            <h2 className="text-section-heading text-foreground">Ready to Get Started</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-grid">
            {contactCards.map((card, i) => (
              <AnimatedSection key={card.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="bg-card rounded-card p-4x shadow-card text-center hover:shadow-card-hover transition-all h-full"
                >
                  <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3x">
                    <card.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="text-subheading font-semibold text-foreground mb-1x">{card.title}</h3>
                  <p className="text-small text-muted-foreground mb-2x">{card.subtitle}</p>
                  {card.details.map((detail, j) => (
                    <p key={j} className="text-body text-foreground">{detail}</p>
                  ))}
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form + Map */}
      <section id="contact-form" className="section-padding bg-muted">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-grid">
            {/* Map Placeholder */}
            <AnimatedSection>
              <div className="bg-card rounded-card shadow-card overflow-hidden h-full min-h-[400px]">
                <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-accent/40 mx-auto mb-3x" />
                    <p className="text-subheading font-semibold text-foreground mb-1x">Our Location</p>
                    <p className="text-body text-muted-foreground">123 Business Avenue</p>
                    <p className="text-body text-muted-foreground">New York, NY 10001</p>
                    <p className="text-small text-muted-foreground mt-3x flex items-center justify-center gap-1x">
                      <Clock className="w-4 h-4" /> Mon - Fri: 9AM - 6PM EST
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Form */}
            <AnimatedSection delay={0.2}>
              <div className="bg-card rounded-card p-4x shadow-card">
                <h3 className="text-subheading font-semibold text-foreground mb-4x">
                  Get in Touch
                </h3>
                <form onSubmit={handleSubmit} className="space-y-3x">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3x">
                    <Input
                      placeholder="First Name"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="rounded-lg h-12"
                    />
                    <Input
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="rounded-lg h-12"
                    />
                  </div>
                  <Input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="rounded-lg h-12"
                  />
                  <Textarea
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="rounded-lg min-h-[140px]"
                  />
                  <Button variant="cta" size="auto" type="submit" className="w-full justify-center">
                    Submit Now
                    <Send className="ml-2 w-4 h-4" />
                  </Button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="section-padding bg-background">
        <div className="container-site">
          <AnimatedSection className="text-center mb-8x">
            <p className="text-small font-semibold text-accent uppercase tracking-wider mb-2x">Our Offices</p>
            <h2 className="text-section-heading text-foreground">Office Locations</h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-grid">
            {offices.map((office, i) => (
              <AnimatedSection key={office.city} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-card rounded-card p-4x shadow-card hover:shadow-card-hover transition-all text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3x">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <p className="text-small text-accent font-semibold mb-1x">{office.type}</p>
                  <h3 className="text-subheading font-semibold text-foreground mb-1x">{office.city}</h3>
                  <p className="text-body text-muted-foreground">{office.address}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactUs;
