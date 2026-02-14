import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground mb-4">Contact</p>
              <h1 className="text-4xl md:text-5xl font-semibold text-foreground leading-[1.1] mb-6">Get in touch</h1>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mb-12">
                Have a question or ready to start your property journey? We'd love to hear from you.
              </p>

              <div className="space-y-8">
                {[
                  { icon: MapPin, title: "Office", text: "42 Premium Avenue, Bandra West\nMumbai, Maharashtra 400050" },
                  { icon: Phone, title: "Phone", text: "+91 98765 43210", href: "tel:+919876543210" },
                  { icon: Mail, title: "Email", text: "hello@rkestate.in", href: "mailto:hello@rkestate.in" },
                  { icon: Clock, title: "Working Hours", text: "Mon – Sat: 9:00 AM – 7:00 PM\nSunday: By appointment" },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                      <item.icon className="w-4 h-4 text-foreground" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-1">{item.title}</h4>
                      {item.href ? (
                        <a href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">{item.text}</a>
                      ) : (
                        <p className="text-sm text-muted-foreground whitespace-pre-line">{item.text}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-border">
                <p className="text-xs font-medium uppercase tracking-wider text-foreground mb-4">Follow us</p>
                <div className="flex gap-4">
                  {["Instagram", "LinkedIn", "Twitter"].map((s) => (
                    <a key={s} href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                      {s} <ArrowUpRight className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
              <div className="p-8 lg:p-10 rounded-lg border border-border bg-card">
                <h3 className="text-xl font-semibold text-card-foreground mb-8">Send us a message</h3>

                {submitted ? (
                  <div className="py-16 text-center">
                    <div className="w-12 h-12 mx-auto rounded-full bg-muted flex items-center justify-center mb-4">
                      <Mail className="w-5 h-5 text-foreground" />
                    </div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">Message sent!</h4>
                    <p className="text-sm text-muted-foreground">We'll get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-medium text-foreground mb-2 block">Name</label>
                        <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Your name" required className="w-full px-4 py-3 bg-background rounded-lg border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors" />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-foreground mb-2 block">Email</label>
                        <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="you@example.com" required className="w-full px-4 py-3 bg-background rounded-lg border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-medium text-foreground mb-2 block">Phone</label>
                        <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+91 98765 43210" className="w-full px-4 py-3 bg-background rounded-lg border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors" />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-foreground mb-2 block">Subject</label>
                        <select value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} className="w-full px-4 py-3 bg-background rounded-lg border border-border text-sm text-foreground focus:outline-none focus:border-foreground/30 transition-colors appearance-none cursor-pointer">
                          <option value="">Select...</option>
                          <option value="buy">Buying a Property</option>
                          <option value="sell">Selling a Property</option>
                          <option value="rent">Renting</option>
                          <option value="invest">Investment</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-foreground mb-2 block">Message</label>
                      <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Tell us about your requirements..." rows={5} required className="w-full px-4 py-3 bg-background rounded-lg border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors resize-none" />
                    </div>
                    <button type="submit" className="w-full py-3.5 bg-foreground text-background rounded-lg text-sm font-medium hover:bg-foreground/90 transition-colors">
                      Send Message
                    </button>
                  </form>
                )}
              </div>

              <div className="mt-6 rounded-lg border border-border overflow-hidden aspect-[2/1] bg-muted flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">Map integration available with Google Maps API</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
