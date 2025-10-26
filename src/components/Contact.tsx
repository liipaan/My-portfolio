import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Github, Linkedin, Mail, Download, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission (replace with actual backend call)
    setTimeout(() => {
      toast({
        title: "Fariin la diray!",
        description: "Waad ku mahadsan tahay xidhiidhka. Waan kula soo xiriiri doonaa dhawaan.",
      });
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Contact</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Ma hayso mashruuc? Aan ka wada hadalno
            </p>
            <div className="w-20 h-1 bg-primary mx-auto mt-4"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Form */}
            <Card className="p-8 bg-card/50 backdrop-blur-sm border-border card-shadow animate-fade-in">
              <h3 className="text-2xl font-bold mb-6 text-primary">Send Me</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                   Your Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Mohamed Ahmed"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-background border-border focus:border-primary"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-background border-border focus:border-primary"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                   Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Halkan ku qor fariintaada..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="bg-background border-border focus:border-primary resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground glow-effect"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Diraya..." : "Dir Fariin"}
                  <Send className="ml-2" size={18} />
                </Button>
              </form>
            </Card>

            {/* Contact Info & Social Links */}
            <div className="space-y-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <Card className="p-8 bg-card/50 backdrop-blur-sm border-border card-shadow">
                <h3 className="text-2xl font-bold mb-6 text-primary">message Direct</h3>
                <div className="space-y-4">
                  <a
                    href="mailto:maxamedliibaan394@gmail.com"
                    className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Mail size={24} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-sm">maxamedliibaan394@gmail.com</p>
                    </div>
                  </a>
                  <a
                    href="https://github.com/liibaan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Github size={24} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">GitHub</p>
                      <p className="text-sm">liibaan</p>
                    </div>
                  </a>
                  <a
                    href="https://linkedin.com/in/modev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Linkedin size={24} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">LinkedIn</p>
                      <p className="text-sm">Mohamed Liibaan Mohamed</p>
                    </div>
                  </a>
                </div>
              </Card>

              <Card className="p-8 bg-card/50 backdrop-blur-sm border-border card-shadow text-center">
                <h3 className="text-xl font-bold mb-4">Soo Deji CV-gayga</h3>
                <p className="text-muted-foreground mb-6">
                  Raadi macluumaad dheeraad ah oo ku saabsan khibradayda iyo xirfadahayga
                </p>
                <Button
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                  asChild
                >
                  <a href="/cv-mohamed-modev.pdf" download>
                    <Download className="mr-2" size={18} />
                  Download My CV
                  </a>
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
