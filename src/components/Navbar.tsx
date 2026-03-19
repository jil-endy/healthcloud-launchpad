import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Heart, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 right-0 z-20 px-4 sm:px-6 py-4 sm:py-5">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 text-primary-foreground">
          <Heart className="w-6 h-6 sm:w-7 sm:h-7 fill-current" />
          <span className="font-heading text-lg sm:text-xl font-bold tracking-tight">HealthCloud</span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8 text-primary-foreground/80 font-body text-sm">
          <a href="#features" className="hover:text-primary-foreground transition-colors">Features</a>
          <a href="#about" className="hover:text-primary-foreground transition-colors">About</a>
          <a href="#contact" className="hover:text-primary-foreground transition-colors">Contact</a>
          <Button size="sm" variant="secondary" className="font-heading font-semibold">
            Sign In
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-primary-foreground p-2 -mr-2"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden"
          >
            <div className="container mx-auto flex flex-col gap-4 pt-6 pb-4 text-primary-foreground font-body">
              <a href="#features" onClick={() => setOpen(false)} className="py-2 text-base hover:opacity-80 transition-opacity">Features</a>
              <a href="#about" onClick={() => setOpen(false)} className="py-2 text-base hover:opacity-80 transition-opacity">About</a>
              <a href="#contact" onClick={() => setOpen(false)} className="py-2 text-base hover:opacity-80 transition-opacity">Contact</a>
              <Button size="default" variant="secondary" className="font-heading font-semibold w-full mt-2">
                Sign In
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
