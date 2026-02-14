import { motion } from "framer-motion";
import { ArrowRight, Users, Home, Award, Target } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroBg from "@/assets/hero-bg.jpg";

const stats = [
  { value: "500+", label: "Properties Sold" },
  { value: "200+", label: "Happy Families" },
  { value: "15+", label: "Cities" },
  { value: "10+", label: "Years Experience" },
];

const values = [
  { icon: Target, title: "Our Mission", description: "To make premium real estate accessible through transparency, expertise, and personalized service." },
  { icon: Users, title: "Client First", description: "Every decision we make starts with what's best for our clients. Your goals are our goals." },
  { icon: Home, title: "Quality Properties", description: "We only list properties that meet our rigorous standards for quality, location, and value." },
  { icon: Award, title: "Proven Track Record", description: "A decade of successful transactions and lasting relationships built on trust." },
];

const team = [
  { name: "Arjun Mehta", role: "Founder & CEO", initials: "AM" },
  { name: "Priya Kapoor", role: "Head of Sales", initials: "PK" },
  { name: "Rahul Singh", role: "Chief Architect", initials: "RS" },
  { name: "Neha Sharma", role: "Client Relations", initials: "NS" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground mb-4">About RK Estate</p>
              <h1 className="text-4xl md:text-5xl font-semibold text-foreground leading-[1.1] mb-6">
                Building trust through exceptional service
              </h1>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-md mb-8">
                Founded in 2015, RK Estate has grown from a boutique agency to one of India's most trusted premium real estate firms.
              </p>
              <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background rounded-lg text-sm font-medium hover:bg-foreground/90 transition-colors">
                Get in Touch <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="aspect-[4/3] rounded-lg overflow-hidden">
              <img src={heroBg} alt="Estately office" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 border-y border-border">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="text-3xl font-semibold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6 lg:px-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground">What drives us</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, i) => (
              <motion.div key={value.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="p-8 rounded-lg border border-border">
                <value.icon className="w-5 h-5 text-foreground mb-5" />
                <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 border-t border-border">
        <div className="container mx-auto px-6 lg:px-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground">Our team</h2>
            <p className="text-muted-foreground text-sm mt-2">The people behind RK Estate</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="w-20 h-20 mx-auto rounded-full bg-muted flex items-center justify-center mb-4">
                  <span className="text-lg font-medium text-foreground">{member.initials}</span>
                </div>
                <h4 className="text-sm font-medium text-foreground">{member.name}</h4>
                <p className="text-xs text-muted-foreground mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-foreground">
        <div className="container mx-auto px-6 lg:px-16 text-center">
          <h2 className="text-3xl font-semibold text-background mb-4">Let's work together</h2>
          <p className="text-background/50 text-sm mb-8 max-w-md mx-auto">Whether you're buying, selling, or investing — we're here to help.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 bg-background text-foreground rounded-lg text-sm font-medium hover:bg-background/90 transition-colors">
            Contact Us <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
