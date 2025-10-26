import { ExternalLink, Github } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Goob ganacsiga ah oo dhamaystiran oo leh shopping cart, payment integration, iyo admin dashboard. Waxa loo sameeyey in ay u fududeeyso ganacsiga online.",
      tech: ["React", "Node.js", "MongoDb", "Express", "Tailwind CSS"],
      liveUrl: "https://demo-ecommerce.com",
      githubUrl: "https://github.com/liibaan",
      color: "primary"
    },
    {
      title: "Task Management App",
      description: "Mobile application oo loogu talagalay in lagu maareeyo hawlaha maalinlaha ah. Waxay ka kooban tahay team collaboration, notifications, iyo task tracking.",
      tech: ["React Native", "Firebase", "Redux", "JavaScript"],
      liveUrl: "https://taskapp-demo.com",
      githubUrl: "https://github.com/liibaan",
      color: "secondary"
    },
    {
      title: "Blog CMS Platform",
      description: "Content Management System oo casri ah oo loogu talagalay bloggers. Waxay leedahay rich text editor, image uploads, iyo SEO optimization.",
      tech: ["Next.js", "MongoDB", "TailwindCSS", "Cloudinary"],
      liveUrl: "https://blog-cms-demo.com",
      githubUrl: "https://github.com/liibaan",
      color: "accent"
    },
    {
      title: "Real-Time Chat Application",
      description: "Application chat ah oo waqtiga dhabta ah ah oo leh group chats, file sharing, iyo end-to-end encryption. Ku habboon shirkadaha iyo kooxaha.",
      tech: ["React", "Socket.io", "Express", "Redis", "JWT"],
      liveUrl: "https://chat-demo.com",
      githubUrl: "https://github.com/liibaan",
      color: "primary"
    },
    {
      title: "Weather Dashboard",
      description: "Dashboard caqli-galnimada ah oo ku saabsan cimilada oo leh real-time updates, forecasts, iyo interactive maps. API integration oo qurux badan.",
      tech: ["React", "OpenWeather API", "JavaScript", "Tailwind CSS"],
      liveUrl: "https://weather-dashboard-demo.com",
      githubUrl: "https://github.com/liibaan",
      color: "secondary"
    },
  ];

  return (
    <section id="projects" className="py-20 md:py-32 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">My Work</span>
            </h2>
            <p className="text-muted-foreground text-lg">I'm Proud on this works</p>
            <div className="w-20 h-1 bg-primary mx-auto mt-4"></div>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="group p-6 bg-card/50 backdrop-blur-sm border-border card-shadow hover:border-primary/50 transition-all hover:scale-[1.02] animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Project Header */}
                <div className="mb-4">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="outline"
                      className="border-primary/50 text-primary hover:bg-primary/10 transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <Button
                    variant="default"
                    size="sm"
                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                    asChild
                  >
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={16} className="mr-2" />
                      Live Demo
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-primary text-primary hover:bg-primary/10"
                    asChild
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github size={16} className="mr-2" />
                      GitHub
                    </a>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
