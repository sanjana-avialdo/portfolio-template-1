import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { portfolioData } from "@/data/portfolio";

export function HeroSection() {
  const { name, title, bio } = portfolioData;

  return (
    <section className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 text-center">
      <div className="max-w-3xl space-y-6">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Hello, I&apos;m
        </p>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          {name}
        </h1>
        <p className="text-xl text-muted-foreground sm:text-2xl">{title}</p>
        <p className="mx-auto max-w-xl text-base text-muted-foreground">
          {bio}
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button asChild size="lg">
            <Link href="#projects">View My Work</Link>
          </Button>
          <Button variant="outline" asChild size="lg">
            <Link href="#contact">Get in Touch</Link>
          </Button>
        </div>
      </div>

      <Link
        href="#about"
        className="mt-16 animate-bounce text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowDown className="h-6 w-6" />
        <span className="sr-only">Scroll down</span>
      </Link>
    </section>
  );
}
