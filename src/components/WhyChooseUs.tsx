import { Shield, TrendingUp, Users, Award } from "lucide-react";
import { motion } from "framer-motion";

const reasons = [
  {
    icon: Shield,
    title: "Transparent Process",
    description: "Clear documentation and full legal compliance at every step.",
  },
  {
    icon: TrendingUp,
    title: "Market Expertise",
    description: "Data-driven insights for smart investment decisions.",
  },
  {
    icon: Users,
    title: "Personal Guidance",
    description: "Dedicated managers who understand your unique needs.",
  },
  {
    icon: Award,
    title: "Premium Portfolio",
    description: "Exclusive access to handpicked prestigious properties.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Why work with us
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              We redefine real estate with a commitment to excellence, integrity, and an unwavering focus on your aspirations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <reason.icon className="w-5 h-5 text-foreground mb-4" />
                <h3 className="text-base font-semibold text-foreground mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
