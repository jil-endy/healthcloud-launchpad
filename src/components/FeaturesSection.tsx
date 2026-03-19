import { motion } from "framer-motion";
import { CalendarCheck, FileText, MessageCircle, Pill, Shield, Smartphone } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Medical Records",
    description: "Access your full NHS health records securely anytime, from test results to referral letters.",
  },
  {
    icon: CalendarCheck,
    title: "Appointments",
    description: "Book, reschedule, or cancel GP and hospital appointments in seconds.",
  },
  {
    icon: Pill,
    title: "Prescriptions",
    description: "Request repeat prescriptions and track medication deliveries to your pharmacy.",
  },
  {
    icon: MessageCircle,
    title: "GP Messaging",
    description: "Send secure messages to your practice and get responses without waiting on hold.",
  },
  {
    icon: Shield,
    title: "NHS-Grade Security",
    description: "End-to-end encryption and full compliance with NHS data standards and GDPR.",
  },
  {
    icon: Smartphone,
    title: "Works Everywhere",
    description: "Beautiful on desktop, tablet, and mobile — your health data travels with you.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const FeaturesSection = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Everything you need, one app
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-body">
            Designed with NHS patients in mind — simple, secure, and always available.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              className="group rounded-xl bg-card p-8 transition-shadow duration-300 border border-border"
              style={{ boxShadow: "var(--card-shadow)" }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "var(--card-shadow-hover)")}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "var(--card-shadow)")}
            >
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center mb-5">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-card-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground font-body leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
