import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 right-0 z-20 px-6 py-5">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 text-primary-foreground">
          <Heart className="w-7 h-7 fill-current" />
          <span className="font-heading text-xl font-bold tracking-tight">HealthCloud</span>
        </div>
        <div className="hidden sm:flex items-center gap-8 text-primary-foreground/80 font-body text-sm">
          <a href="#features" className="hover:text-primary-foreground transition-colors">Features</a>
          <a href="#about" className="hover:text-primary-foreground transition-colors">About</a>
          <a href="#contact" className="hover:text-primary-foreground transition-colors">Contact</a>
          <Button size="sm" variant="secondary" className="font-heading font-semibold">
            Sign In
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
