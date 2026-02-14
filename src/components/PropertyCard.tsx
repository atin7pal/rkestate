import { Link } from "react-router-dom";
import { MapPin, Bed, Bath, Maximize, Heart } from "lucide-react";
import { motion } from "framer-motion";
import type { Property } from "@/lib/data";

import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";

const propertyImages: Record<string, string> = {
  "1": property1,
  "2": property2,
  "3": property3,
  "4": property4,
  "5": property5,
  "6": property6,
  "7": property1,
  "8": property2,
  "9": property3,
};

interface PropertyCardProps {
  property: Property;
  index?: number;
  layout?: "grid" | "list";
}

const PropertyCard = ({ property, index = 0, layout = "grid" }: PropertyCardProps) => {
  const image = propertyImages[property.id] || property1;

  if (layout === "list") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.05, duration: 0.4 }}
      >
        <Link
          to={`/property/${property.id}`}
          className="group flex flex-col md:flex-row bg-card rounded-lg overflow-hidden border border-border hover:border-foreground/10 transition-all duration-300"
        >
          <div className="relative w-full md:w-72 lg:w-80 shrink-0 aspect-[4/3] md:aspect-auto overflow-hidden">
            <img
              src={image}
              alt={property.title}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
            />
            <div className="absolute top-3 left-3 flex gap-2">
              {property.isNew && (
                <span className="px-2.5 py-1 bg-foreground text-background text-[11px] font-medium rounded-full">
                  New
                </span>
              )}
              <span className="px-2.5 py-1 bg-background/90 backdrop-blur-sm text-foreground text-[11px] font-medium rounded-full capitalize">
                {property.type}
              </span>
            </div>
          </div>

          <div className="flex-1 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-card-foreground group-hover:text-foreground/70 transition-colors">
                    {property.title}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1.5 text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    <span className="text-xs">{property.location}, {property.city}</span>
                  </div>
                </div>
                <span className="text-xl font-semibold text-foreground shrink-0 ml-4">
                  {property.priceLabel}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-3 line-clamp-2 leading-relaxed">
                {property.description}
              </p>
            </div>
            <div className="flex items-center gap-6 mt-4 pt-4 border-t border-border">
              {property.bedrooms > 0 && (
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Bed className="w-3.5 h-3.5" />
                  <span className="text-xs">{property.bedrooms} Beds</span>
                </div>
              )}
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Bath className="w-3.5 h-3.5" />
                <span className="text-xs">{property.bathrooms} Baths</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Maximize className="w-3.5 h-3.5" />
                <span className="text-xs">{property.sqft} sqft</span>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link
        to={`/property/${property.id}`}
        className="group block bg-card rounded-lg overflow-hidden border border-border hover:border-foreground/10 transition-all duration-300"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={image}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            {property.isNew && (
              <span className="px-2.5 py-1 bg-foreground text-background text-[11px] font-medium rounded-full">
                New
              </span>
            )}
            <span className="px-2.5 py-1 bg-background/90 backdrop-blur-sm text-foreground text-[11px] font-medium rounded-full capitalize">
              {property.type}
            </span>
          </div>
          <button
            onClick={(e) => e.preventDefault()}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
          >
            <Heart className="w-3.5 h-3.5 text-foreground" />
          </button>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between">
            <h3 className="text-base font-semibold text-card-foreground">
              {property.title}
            </h3>
            <span className="text-base font-semibold text-foreground shrink-0 ml-3">
              {property.priceLabel}
            </span>
          </div>
          <div className="flex items-center gap-1.5 mt-2 text-muted-foreground">
            <MapPin className="w-3 h-3" />
            <span className="text-xs">{property.location}</span>
          </div>

          <div className="flex items-center gap-5 mt-4 pt-4 border-t border-border">
            {property.bedrooms > 0 && (
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Bed className="w-3.5 h-3.5" />
                <span className="text-xs">{property.bedrooms} Beds</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Bath className="w-3.5 h-3.5" />
              <span className="text-xs">{property.bathrooms} Baths</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Maximize className="w-3.5 h-3.5" />
              <span className="text-xs">{property.sqft} sqft</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default PropertyCard;
