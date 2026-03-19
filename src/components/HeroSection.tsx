import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-health.png";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden min-h-[80vh] sm:min-h-[90vh] flex items-center pt-20 sm:pt-0">
      {/* Background gradient */}
      <div className="absolute inset-0" style={{ background: "var(--hero-gradient)" }} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(196_56%_48%_/_0.3),_transparent_60%)]" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 py-12 sm:py-20 grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-primary-foreground"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-foreground/15 text-sm font-medium backdrop-blur-sm mb-6 border border-primary-foreground/20">
            Trusted by the NHS
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-4 sm:mb-6">
            Your health,
            <br />
            in your hands.
          </h1>
          <p className="text-lg sm:text-xl leading-relaxed opacity-90 max-w-lg mb-10 font-body">
            HealthCloud gives NHS patients secure access to medical records, appointments, prescriptions, and GP messaging — all in one place.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" variant="secondary" className="font-heading font-semibold text-base gap-2 shadow-lg">
              Get Started Free <ArrowRight className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="ghost" className="font-heading font-semibold text-base text-primary-foreground border border-primary-foreground/30 hover:bg-primary-foreground/10">
              Learn More
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="hidden lg:block"
        >
          <img
            src={heroImage}
            alt="HealthCloud digital health platform illustration"
            className="w-full max-w-lg mx-auto rounded-2xl shadow-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
