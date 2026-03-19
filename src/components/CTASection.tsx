import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="container mx-auto max-w-4xl rounded-2xl p-8 sm:p-12 md:p-16 text-center text-primary-foreground relative overflow-hidden"
        style={{ background: "var(--hero-gradient)" }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_hsl(162_48%_42%_/_0.3),_transparent_50%)]" />
        <div className="relative z-10">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
            Ready to take control of your health?
          </h2>
          <p className="text-lg opacity-90 max-w-xl mx-auto mb-8 font-body">
            Join thousands of NHS patients already using HealthCloud. It's free, secure, and takes under a minute to sign up.
          </p>
          <Button size="lg" variant="secondary" className="font-heading font-semibold text-base gap-2 shadow-lg">
            Create Your Account <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;
