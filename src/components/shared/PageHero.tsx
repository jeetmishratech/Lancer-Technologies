import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  align?: "left" | "center";
  illustration?: React.ReactNode;
  className?: string;
}

const PageHero = ({
  title,
  subtitle,
  ctaText,
  ctaLink = "#",
  align = "left",
  illustration,
  className,
}: PageHeroProps) => (
  <section
    className={cn(
      "relative bg-gradient-to-br from-primary via-primary/95 to-accent/70 overflow-hidden",
      className
    )}
  >
    {/* Decorative circles */}
    <div className="absolute top-10 right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
    <div className="absolute bottom-10 left-10 w-48 h-48 bg-secondary/10 rounded-full blur-3xl" />

    <div className="container-site section-padding relative z-10">
      <div
        className={cn(
          "grid items-center gap-grid",
          illustration ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1",
          !illustration && align === "center" && "text-center"
        )}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={cn(!illustration && align === "center" && "max-w-2xl mx-auto")}
        >
          <h1 className="text-hero-mobile md:text-hero text-primary-foreground mb-3x">
            {title}
          </h1>
          {subtitle && (
            <p className="text-body md:text-subheading text-primary-foreground/80 mb-6x">
              {subtitle}
            </p>
          )}
          {ctaText && (
            <Link to={ctaLink}>
              <Button variant="hero" size="auto">
                {ctaText}
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          )}
        </motion.div>

        {illustration && (
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:flex justify-center"
          >
            {illustration}
          </motion.div>
        )}
      </div>
    </div>
  </section>
);

export default PageHero;
