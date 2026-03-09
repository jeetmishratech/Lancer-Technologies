import { Link } from "react-router-dom";
import { Linkedin, Instagram, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container-site section-padding pb-8x">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-grid">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3x">
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
              <span className="text-accent-foreground font-bold text-lg">C</span>
            </div>
            <span className="text-xl font-bold text-primary-foreground">Lancer Technologies</span>
          </div>
          <p className="text-small text-primary-foreground/70 mb-4x">
            Accelerating careers through personalized guidance and expert mentorship.
          </p>
          <div className="flex items-center gap-3x">
            <Linkedin className="w-5 h-5 cursor-pointer hover:opacity-80 transition-opacity" />
            <Instagram className="w-5 h-5 cursor-pointer hover:opacity-80 transition-opacity" />
            <MapPin className="w-5 h-5 cursor-pointer hover:opacity-80 transition-opacity" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-body font-semibold text-primary-foreground mb-3x">Quick Links</h4>
          <div className="flex flex-col gap-2x">
            <Link to="/" className="text-small text-primary-foreground/70 hover:text-primary-foreground transition-colors">Home</Link>
            <Link to="/about-us" className="text-small text-primary-foreground/70 hover:text-primary-foreground transition-colors">About Us</Link>
            <Link to="/our-services" className="text-small text-primary-foreground/70 hover:text-primary-foreground transition-colors">Services</Link>
            <Link to="/contact-us" className="text-small text-primary-foreground/70 hover:text-primary-foreground transition-colors">Contact Us</Link>
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-body font-semibold text-primary-foreground mb-3x">Services</h4>
          <div className="flex flex-col gap-2x">
            <span className="text-small text-primary-foreground/70">Career Planning</span>
            <span className="text-small text-primary-foreground/70">Resume Optimization</span>
            <span className="text-small text-primary-foreground/70">Interview Prep</span>
            <span className="text-small text-primary-foreground/70">Job Campaigns</span>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-body font-semibold text-primary-foreground mb-3x">Contact</h4>
          <div className="flex flex-col gap-2x">
            <span className="text-small text-primary-foreground/70">hello@lancertechnologies.com</span>
            <span className="text-small text-primary-foreground/70">+1 (555) 123-4567</span>
            <span className="text-small text-primary-foreground/70">123 Business Ave, New York, NY</span>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/20 mt-8x pt-4x text-center">
        <p className="text-small text-primary-foreground/50">
          &copy; {new Date().getFullYear()} Lancer Technologies. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
