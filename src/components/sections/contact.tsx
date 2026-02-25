import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { portfolioData } from "@/data/portfolio";

export function ContactSection() {
  const { email } = portfolioData;

  return (
    <section id="contact" className="py-20 px-4">
      <div className="container mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold tracking-tight mb-4">
          Get in Touch
        </h2>
        <p className="text-muted-foreground mb-8">
          I&apos;m always open to new opportunities and interesting projects.
          Feel free to reach out!
        </p>

        <Button size="lg" asChild>
          <a href={`mailto:${email}`}>
            <Mail className="mr-2 h-4 w-4" />
            Say Hello
          </a>
        </Button>
      </div>
    </section>
  );
}
