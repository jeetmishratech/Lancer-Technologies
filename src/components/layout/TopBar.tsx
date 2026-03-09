import { Mail, Phone, Linkedin, Instagram, MapPin } from "lucide-react";

const TopBar = () => (
  <div className="hidden md:block bg-primary text-primary-foreground">
    <div className="container-site flex items-center justify-between py-2 px-2x md:px-0">
      <div className="flex items-center gap-2x text-small">
        <Mail className="w-4 h-4" />
        <span>hello@careerpro.com</span>
      </div>
      <div className="flex items-center gap-4x text-small">
        <div className="flex items-center gap-2x">
          <Phone className="w-4 h-4" />
          <span>+1 (555) 123-4567</span>
        </div>
        <div className="h-4 w-px bg-primary-foreground/30" />
        <div className="flex items-center gap-3x">
          <Linkedin className="w-4 h-4 cursor-pointer hover:opacity-80 transition-opacity" />
          <Instagram className="w-4 h-4 cursor-pointer hover:opacity-80 transition-opacity" />
          <MapPin className="w-4 h-4 cursor-pointer hover:opacity-80 transition-opacity" />
        </div>
      </div>
    </div>
  </div>
);

export default TopBar;
