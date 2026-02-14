import { Search, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"buy" | "rent">("buy");

  return (
    <section className="relative h-screen flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-foreground/10" />
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-16 pb-16 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-semibold text-primary-foreground leading-[1.1] mb-5">
            Find your perfect
            <br />
            place to live
          </h1>
          <p className="text-primary-foreground/60 text-base max-w-md mb-10 leading-relaxed">
            Handpicked luxury properties across India's most sought-after locations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="max-w-2xl"
        >
          {/* Tabs */}
          <div className="flex gap-6 mb-5">
            {(["buy", "rent"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-sm font-medium capitalize pb-2 transition-all border-b-2 ${
                  activeTab === tab
                    ? "text-primary-foreground border-primary-foreground"
                    : "text-primary-foreground/40 border-transparent hover:text-primary-foreground/70"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 flex items-center gap-3 px-5 py-4 bg-background rounded-lg">
              <MapPin className="w-4 h-4 text-muted-foreground shrink-0" />
              <input
                type="text"
                placeholder="Search city, area or locality..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
            </div>
            <button
              onClick={() => navigate("/properties")}
              className="px-8 py-4 bg-foreground text-background rounded-lg text-sm font-medium hover:bg-foreground/90 transition-colors flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" /> Search
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex gap-16 mt-14"
        >
          {[
            { value: "500+", label: "Properties" },
            { value: "200+", label: "Clients" },
            { value: "15+", label: "Cities" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-semibold text-primary-foreground">{stat.value}</div>
              <div className="text-xs text-primary-foreground/40 mt-1 tracking-wide uppercase">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
