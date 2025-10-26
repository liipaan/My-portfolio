import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-muted-foreground flex items-center justify-center gap-2">
            <span>© 2024 Mo_Dev. Built with</span>
            <Heart size={16} className="text-primary fill-primary animate-pulse" />
            <span>using React & Tailwind CSS</span>
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Mohamed Liibaan Mohamed | Full-Stack Developer
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
