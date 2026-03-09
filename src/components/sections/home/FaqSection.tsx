import AnimatedSection from "@/components/shared/AnimatedSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How long does the placement process typically take?",
    a: "Most candidates are placed within 2 to 4 months, depending on their background, target industry (tech or non-tech), market conditions, and interview performance.",
  },
  {
    q: "Do you only work with Tech careers?",
    a: "No! While we have a strong foundation in tech placement, we also provide comprehensive career services for non-tech roles such as operations, marketing, sales, HR, and finance.",
  },
  {
    q: "What makes your approach different from other services?",
    a: "We provide end-to-end personalized support for both technical and business career paths. Every application is hand-crafted and every candidate receives dedicated mentorship from industry experts — not bulk resume forwarding.",
  },
  {
    q: "Do you provide interview preparation?",
    a: "Absolutely. We conduct industry-specific mock interviews—whether system design for engineers or case studies for business analysts—and provide actionable feedback so you can walk in with clarity.",
  },
  {
    q: "Why should I invest in professional career support?",
    a: "Navigating the job market alone often leads to delays. Our team applies to roles daily, tailors your materials to bridge tech and non-tech requirements, and prepares you thoroughly for every opportunity.",
  },
];

const FaqSection = () => (
  <section className="section-padding bg-muted">
    <div className="container-site max-w-3xl">
      <AnimatedSection className="text-center mb-8x">
        <p className="text-small font-semibold text-accent uppercase tracking-wider mb-2x">FAQ</p>
        <h2 className="text-section-heading text-foreground">Frequently Asked Questions</h2>
      </AnimatedSection>

      <AnimatedSection>
        <Accordion type="single" collapsible className="space-y-2x">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="bg-card rounded-card px-3x shadow-card border-none"
            >
              <AccordionTrigger className="text-body font-semibold text-foreground hover:no-underline py-3x">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-body text-muted-foreground pb-3x">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </AnimatedSection>
    </div>
  </section>
);

export default FaqSection;
