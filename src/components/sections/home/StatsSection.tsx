import { useCountUp } from "@/hooks/useCountUp";

const stats = [
  { value: 500, suffix: "+", label: "Candidates Placed" },
  { value: 95, suffix: "%", label: "Success Rate" },
  { value: 200, suffix: "+", label: "Partner Companies" },
  { value: 3, suffix: "X", label: "Avg Salary Growth" },
  { value: 24, suffix: "/7", label: "Support Available" },
];

const StatItem = ({ value, suffix, label }: { value: number; suffix: string; label: string }) => {
  const { count, ref } = useCountUp(value);
  return (
    <div ref={ref} className="text-center py-3x">
      <div className="text-[36px] md:text-hero font-bold text-accent-foreground leading-none mb-1x">
        {count}
        {suffix}
      </div>
      <p className="text-small md:text-body text-accent-foreground/80">{label}</p>
    </div>
  );
};

const StatsSection = () => (
  <section className="bg-accent py-6x md:py-8x">
    <div className="container-site px-2x">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4x md:gap-6x">
        {stats.map((stat) => (
          <StatItem key={stat.label} {...stat} />
        ))}
      </div>
    </div>
  </section>
);

export default StatsSection;
