import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background/70 py-12 px-6">
      <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-background">
          <Heart className="w-5 h-5 fill-current" />
          <span className="font-heading font-bold">HealthCloud</span>
        </div>
        <p className="text-sm font-body">
          © 2026 HealthCloud. An NHS-approved digital health service.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
