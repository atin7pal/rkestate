import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section className="py-24 lg:py-32 bg-foreground">
      <div className="container mx-auto px-6 lg:px-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-lg mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-background mb-4">
            Ready to find your dream home?
          </h2>
          <p className="text-background/50 text-sm mb-8 leading-relaxed">
            Let our experts guide you to the perfect property. Get started with a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-background text-foreground rounded-lg text-sm font-medium hover:bg-background/90 transition-colors"
            >
              Get in Touch <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/properties"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border border-background/20 text-background rounded-lg text-sm font-medium hover:bg-background/10 transition-colors"
            >
              Browse Properties
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
