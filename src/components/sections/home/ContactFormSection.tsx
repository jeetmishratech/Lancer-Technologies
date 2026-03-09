import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { Send, Mail, Phone, MapPin } from "lucide-react";

const ContactFormSection = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <section className="section-padding bg-background">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-grid items-start">
          <AnimatedSection>
            <p className="text-small font-semibold text-accent uppercase tracking-wider mb-2x">
              Get In Touch
            </p>
            <h2 className="text-section-heading text-foreground mb-3x">
              Let&apos;s Start Your Journey
            </h2>
            <p className="text-body text-muted-foreground mb-6x">
              Have questions or ready to take the next step? Fill out the form and
              our team will get back to you within 24 hours.
            </p>
            <div className="space-y-3x">
              <div className="flex items-center gap-2x">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <span className="text-body text-foreground">hello@lancertechnologies.com</span>
              </div>
              <div className="flex items-center gap-2x">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <span className="text-body text-foreground">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2x">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <span className="text-body text-foreground">123 Business Ave, New York, NY</span>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <form
              onSubmit={handleSubmit}
              className="bg-card rounded-card p-4x shadow-card space-y-3x"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3x">
                <Input
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                  className="rounded-lg h-12"
                />
                <Input
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                  className="rounded-lg h-12"
                />
              </div>
              <Input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="rounded-lg h-12"
              />
              <Textarea
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="rounded-lg min-h-[120px]"
              />
              <Button variant="cta" size="auto" type="submit" className="w-full justify-center">
                Send Message
                <Send className="ml-2 w-4 h-4" />
              </Button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
