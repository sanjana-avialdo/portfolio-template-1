import { portfolioData } from "@/data/portfolio";

export function ExperienceSection() {
  const { experiences } = portfolioData;

  return (
    <section id="experience" className="py-20 px-4 bg-muted/50">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold tracking-tight text-center mb-12">
          Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={`${exp.company}-${exp.period}`}
              className="relative pl-8 border-l-2 border-border"
            >
              <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2 border-primary bg-background" />
              <div className="space-y-1">
                <h3 className="text-lg font-semibold">{exp.role}</h3>
                <p className="text-sm font-medium text-muted-foreground">
                  {exp.company} &middot; {exp.period}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
