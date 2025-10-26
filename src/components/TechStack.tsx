import { Card } from "@/components/ui/card";
import { Code2, Database, Layers, Wrench } from "lucide-react";

const TechStack = () => {
  const techCategories = [
    {
      title: "Frontend",
      icon: <Code2 className="w-8 h-8 text-primary" />,
      technologies: [
        "React & React Native",
        "TypeScript & JavaScript",
        "Tailwind CSS",
        "Redux & Context API",
        "Next.js",
        "HTML5 & CSS3",
      ],
    },
    {
      title: "Backend",
      icon: <Layers className="w-8 h-8 text-secondary" />,
      technologies: [
        "Node.js & Express",
        "RESTful APIs",
        "Express",
        "PHP",
        "Authentication & JWT",
        "Clerk",
      ],
    },
    {
      title: "Database & Cloud",
      icon: <Database className="w-8 h-8 text-accent" />,
      technologies: [
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "Firebase",
        "Supabase",
        "AWS & Vercel",
      ],
    },
    {
      title: "Tools & Others",
      icon: <Wrench className="w-8 h-8 text-primary" />,
      technologies: [
        "Git & GitHub",
        "Docker",
        "VS Code",
        "Postman",
        "Figma",
        "Illustrator",
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">My Skills</span>
            </h2>
            <p className="text-muted-foreground text-lg">Tiknoolajiyada aan isticmaalo</p>
            <div className="w-20 h-1 bg-primary mx-auto mt-4"></div>
          </div>

          {/* Tech Categories Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {techCategories.map((category, index) => (
              <Card
                key={index}
                className="p-8 bg-card/50 backdrop-blur-sm border-border card-shadow hover:border-primary/50 transition-all hover:scale-[1.02] animate-fade-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="group-hover:scale-110 transition-transform">
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-bold">{category.title}</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {category.technologies.map((tech, techIndex) => (
                    <div
                      key={techIndex}
                      className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group/item"
                    >
                      <div className="w-2 h-2 bg-primary rounded-full group-hover/item:scale-150 transition-transform"></div>
                      <span className="text-sm">{tech}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          {/* Tech Icons Visual (Optional Enhancement) */}
          <div className="mt-16 text-center animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <p className="text-muted-foreground mb-6">
              ... iyo qalabyo kale oo badan oo aan isticmaalo maalin walba
            </p>
            <div className="flex flex-wrap justify-center gap-4 opacity-50">
              {["React", "Node.js", "TypeScript", "PostgreSQL", "MongoDB", "Tailwind", "Docker", "AWS"].map(
                (tech, index) => (
                  <div
                    key={index}
                    className="px-4 py-2 bg-muted/30 rounded-lg text-sm hover:bg-primary/10 hover:text-primary transition-all hover:scale-105"
                  >
                    {tech}
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
