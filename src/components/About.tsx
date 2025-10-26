import { Code2, Lightbulb, Users, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const coreSkills = [
    "React & React Native",
    "TypeScript & JavaScript",
    "Tailwind CSS & Styling",
    "Node.js & Express",
    "PostgreSQL & MongoDB",
    "RESTful APIs & GraphQL",
    "Git & Version Control",
    "Agile Development",
  ];

  const softSkills = [
    {
      icon: <Code2 className="w-8 h-8 text-primary" />,
      title: "Problem Solving",
      description: "Xallinta dhib-dhibaha kakan oo dhakhso ah",
    },
    {
      icon: <Users className="w-8 h-8 text-secondary" />,
      title: "Team Collaboration",
      description: "Iskaashiga kooxda si wax ku ool ah",
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-accent" />,
      title: "Creative Thinking",
      description: "Fikrado cusub oo xallinta dhibaatooyinka",
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: "Fast Learner",
      description: "Si degdeg ah u barasho tiknoolajiyada cusub",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Waa Kuma <span className="text-gradient">Mo_Dev</span>?
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto"></div>
          </div>

          {/* About Content */}
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="animate-fade-in">
              <Card className="p-8 bg-card/50 backdrop-blur-sm border-border card-shadow hover:border-primary/50 transition-all">
                <h3 className="text-2xl font-bold mb-4 text-primary">My Work</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Waxaan ahay Full-Stack Developer oo xiiso u qaba in la sameeyo applications casri ah oo 
                  awood u leh inay xalliyaan dhibaatooyinka dhabta ah. Khibradaydu waxay ku jirtaa dhismaha 
                  web applications iyo mobile apps ayadoo la isticmaalayo tiknoolajiyada ugu dambeeyay.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Waxaan jacaylaa in aan barto tiknoolajiyado cusub, waxaanan ku faraxsanahay inaan la 
                  shaqeeyo kooxo si aan u sameyno solutions oo taaban kara nolosha dadka. Hadafkaygu waa 
                  in aan ku sameeyoo code nadiif ah, waxtar leh, oo la maareyn karo.
                </p>
              </Card>
            </div>

            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <Card className="p-8 bg-card/50 backdrop-blur-sm border-border card-shadow hover:border-primary/50 transition-all">
                <h3 className="text-2xl font-bold mb-6 text-primary">Xirfadaha Aasaasiga ah</h3>
                <div className="grid grid-cols-2 gap-3">
                  {coreSkills.map((skill, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm">{skill}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>

          {/* Soft Skills */}
          <div className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <h3 className="text-3xl font-bold mb-8 text-center">Soft Skills</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {softSkills.map((skill, index) => (
                <Card
                  key={index}
                  className="p-6 bg-card/50 backdrop-blur-sm border-border card-shadow hover:border-primary/50 transition-all hover:scale-105 group"
                >
                  <div className="mb-4 group-hover:scale-110 transition-transform">{skill.icon}</div>
                  <h4 className="text-lg font-semibold mb-2">{skill.title}</h4>
                  <p className="text-sm text-muted-foreground">{skill.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
