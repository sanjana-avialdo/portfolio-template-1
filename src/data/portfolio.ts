import { PortfolioData } from "@/types/portfolio";

export const portfolioData: PortfolioData = {
  name: "John Doe",
  title: "Full Stack Developer",
  bio: "I build modern web applications with a focus on performance, accessibility, and great user experiences. Passionate about clean code and elegant solutions.",
  email: "hello@johndoe.dev",
  location: "San Francisco, CA",
  avatarUrl: "/avatar.jpg",
  resumeUrl: "/resume.pdf",

  navItems: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  socialLinks: [
    { platform: "GitHub", url: "https://github.com", icon: "github" },
    { platform: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
    { platform: "Twitter", url: "https://twitter.com", icon: "twitter" },
  ],

  projects: [
    {
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce platform with real-time inventory management, payment processing, and admin dashboard.",
      tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates, drag-and-drop, and team workspaces.",
      tags: ["React", "Node.js", "Socket.io", "MongoDB"],
      liveUrl: "https://example.com",
      githubUrl: "https://github.com",
    },
    {
      title: "AI Content Generator",
      description:
        "An AI-powered content generation tool that helps writers create blog posts, social media content, and more.",
      tags: ["Python", "FastAPI", "OpenAI", "React"],
      githubUrl: "https://github.com",
    },
    {
      title: "Weather Dashboard",
      description:
        "A weather dashboard with interactive maps, historical data charts, and location-based forecasting.",
      tags: ["Vue.js", "D3.js", "Express", "Redis"],
      liveUrl: "https://example.com",
    },
  ],

  skills: [
    { name: "TypeScript", category: "Languages" },
    { name: "JavaScript", category: "Languages" },
    { name: "Python", category: "Languages" },
    { name: "Go", category: "Languages" },
    { name: "React", category: "Frontend" },
    { name: "Next.js", category: "Frontend" },
    { name: "Tailwind CSS", category: "Frontend" },
    { name: "Vue.js", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "Express", category: "Backend" },
    { name: "FastAPI", category: "Backend" },
    { name: "GraphQL", category: "Backend" },
    { name: "PostgreSQL", category: "Database" },
    { name: "MongoDB", category: "Database" },
    { name: "Redis", category: "Database" },
    { name: "Docker", category: "DevOps" },
    { name: "AWS", category: "DevOps" },
    { name: "CI/CD", category: "DevOps" },
  ],

  experiences: [
    {
      role: "Senior Full Stack Developer",
      company: "Tech Corp",
      period: "2022 - Present",
      description:
        "Leading development of customer-facing web applications. Architected microservices backend serving 100K+ users.",
    },
    {
      role: "Full Stack Developer",
      company: "StartupXYZ",
      period: "2020 - 2022",
      description:
        "Built and maintained multiple React applications. Implemented CI/CD pipelines and improved deployment speed by 60%.",
    },
    {
      role: "Frontend Developer",
      company: "Digital Agency",
      period: "2018 - 2020",
      description:
        "Developed responsive web applications for various clients. Introduced component-based architecture and design system.",
    },
  ],
};
