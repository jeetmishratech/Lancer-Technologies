import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { Star } from "lucide-react";

const testimonials = [
  {
    company: "Fortune 500 Tech Co.",
    quote: "The team restructured my resume and prepared me for every interview round. Within weeks, I had multiple offers on the table.",
    name: "Alex M.",
    role: "Software Engineer",
  },
  {
    company: "Leading Cloud Platform",
    quote: "Their personalized approach made all the difference. They strategically positioned me for the right roles rather than mass-applying.",
    name: "Sarah K.",
    role: "Data Analyst",
  },
  {
    company: "Major Financial Institution",
    quote: "After a career gap, I wasn't sure where to start. The mentorship and daily job applications got me placed at a top firm in record time.",
    name: "Raj P.",
    role: "Business Analyst",
  },
  {
    company: "Global Consulting Firm",
    quote: "Offer negotiation support was outstanding. They helped me secure a package that was significantly above my initial expectations.",
    name: "Priya S.",
    role: "Product Manager",
  },
  {
    company: "Top E-Commerce Company",
    quote: "From resume rewrite to onboarding, the entire experience was seamless. I felt supported and confident throughout the process.",
    name: "James L.",
    role: "DevOps Engineer",
  },
];

const TestimonialsSlider = () => (
  <section className="section-padding bg-muted">
    <div className="container-site">
      <AnimatedSection className="text-center mb-8x">
        <p className="text-small font-semibold text-accent uppercase tracking-wider mb-2x">Testimonials</p>
        <h2 className="text-section-heading text-foreground">What Our Candidates Say</h2>
      </AnimatedSection>

      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="pb-12"
      >
        {testimonials.map((t, i) => (
          <SwiperSlide key={i}>
            <div className="bg-card rounded-card p-3x shadow-card h-full flex flex-col">
              <div className="flex gap-1 mb-3x">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-small font-semibold text-accent mb-2x">{t.company}</p>
              <p className="text-body text-muted-foreground mb-4x flex-1 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-2x mt-auto">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-accent font-semibold text-small">{t.name[0]}</span>
                </div>
                <div>
                  <p className="text-small font-semibold text-foreground">{t.name}</p>
                  <p className="text-small text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>
);

export default TestimonialsSlider;
