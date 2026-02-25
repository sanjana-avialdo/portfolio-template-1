import { MapPin, Mail, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { portfolioData } from "@/data/portfolio";

export function AboutSection() {
  const { bio, email, location, resumeUrl } = portfolioData;

  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl font-bold tracking-tight text-center mb-12">
          About Me
        </h2>

        <div className="space-y-6">
          <p className="text-lg text-muted-foreground leading-relaxed text-center max-w-2xl mx-auto">
            {bio}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>{email}</span>
            </div>
          </div>

          {resumeUrl && (
            <div className="flex justify-center">
              <Button variant="outline" asChild>
                <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
                  <FileText className="mr-2 h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
