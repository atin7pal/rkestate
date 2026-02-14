import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Video, Home, Users, Presentation } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { events } from "@/lib/data";
import { useState } from "react";

const typeLabels: Record<string, string> = {
  "open-house": "Open House",
  webinar: "Webinar",
  exhibition: "Exhibition",
  seminar: "Seminar",
};

const typeIcons: Record<string, React.ElementType> = {
  "open-house": Home,
  webinar: Video,
  exhibition: Presentation,
  seminar: Users,
};

const filters = ["All", "open-house", "webinar", "exhibition", "seminar"];

const Events = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? events
    : events.filter((e) => e.type === activeFilter);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 pb-8">
        <div className="container mx-auto px-6 lg:px-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl md:text-4xl font-semibold text-foreground">Events</h1>
            <p className="text-muted-foreground text-sm mt-2">Upcoming events, open houses, and webinars</p>
          </motion.div>

          <div className="flex flex-wrap gap-2 mt-8">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 text-xs rounded-full transition-all capitalize ${
                  activeFilter === f
                    ? "bg-foreground text-background"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {f === "All" ? "All" : typeLabels[f]}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="space-y-4">
            {filtered.map((event, i) => {
              const Icon = typeIcons[event.type] || Calendar;
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex flex-col md:flex-row gap-6 p-6 border border-border rounded-lg bg-card hover:border-foreground/10 transition-colors"
                >
                  <div className="flex items-center justify-center w-16 h-16 rounded-lg bg-muted shrink-0">
                    <Icon className="w-6 h-6 text-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2.5 py-1 bg-muted text-xs rounded-full text-muted-foreground">
                        {typeLabels[event.type]}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">{event.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{event.description}</p>
                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {event.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {event.time}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {event.location}</span>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <button className="px-5 py-2.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors whitespace-nowrap">
                      Register
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Events;
