import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { properties } from "@/lib/data";
import PropertyCard from "./PropertyCard";

const FeaturedProperties = () => {
  const featured = properties.filter((p) => p.featured);

  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="flex items-end justify-between mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
              Featured Properties
            </h2>
            <p className="text-muted-foreground text-sm mt-2 max-w-md">
              A curated selection of our finest listings
            </p>
          </motion.div>
          <Link
            to="/properties"
            className="hidden md:flex items-center gap-2 text-[13px] font-medium text-foreground hover:gap-3 transition-all"
          >
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.slice(0, 3).map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>

        <Link
          to="/properties"
          className="md:hidden flex items-center justify-center gap-2 text-sm font-medium text-foreground mt-8"
        >
          View all properties <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
};

export default FeaturedProperties;
