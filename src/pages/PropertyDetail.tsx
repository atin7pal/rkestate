import { useParams, Link } from "react-router-dom";
import { ArrowLeft, MapPin, Bed, Bath, Maximize, Calendar, Building2, CheckCircle, Phone, MessageCircle, Download } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { properties } from "@/lib/data";
import { useState } from "react";

import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";

const propertyImages: Record<string, string[]> = {
  "1": [property1, property3, property5],
  "2": [property2, property4, property6],
  "3": [property3, property1, property2],
  "4": [property4, property5, property3],
  "5": [property5, property2, property4],
  "6": [property6, property1, property3],
  "7": [property1, property2, property3],
  "8": [property2, property4, property6],
  "9": [property3, property5, property1],
};

const PropertyDetail = () => {
  const { id } = useParams();
  const property = properties.find((p) => p.id === id);
  const [activeImage, setActiveImage] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

  if (!property) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Property Not Found</h2>
          <Link to="/properties" className="text-sm text-foreground underline underline-offset-4">← Back to Properties</Link>
        </div>
      </div>
    );
  }

  const images = propertyImages[property.id] || [property1, property2, property3];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6 lg:px-16">
          <Link to="/properties" className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors mb-10">
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                <div className="aspect-[16/10] rounded-lg overflow-hidden">
                  <img src={images[activeImage]} alt={property.title} className="w-full h-full object-cover" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {images.map((img, i) => (
                    <button key={i} onClick={() => setActiveImage(i)} className={`aspect-[4/3] rounded-lg overflow-hidden transition-opacity ${activeImage === i ? "opacity-100 ring-2 ring-foreground" : "opacity-50 hover:opacity-80"}`}>
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-10">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-foreground text-background text-[11px] font-medium rounded-full capitalize">{property.type}</span>
                  <span className="px-3 py-1 border border-border text-foreground text-[11px] font-medium rounded-full capitalize">{property.category}</span>
                  {property.isNew && <span className="px-3 py-1 border border-border text-foreground text-[11px] font-medium rounded-full">New</span>}
                </div>

                <h1 className="text-3xl font-semibold text-foreground mb-2">{property.title}</h1>
                <div className="flex items-center gap-1.5 text-muted-foreground mb-6">
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="text-sm">{property.location}, {property.city}</span>
                </div>

                <div className="text-3xl font-semibold text-foreground mb-8">{property.priceLabel}</div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 border border-border rounded-lg mb-10">
                  {property.bedrooms > 0 && (
                    <div className="flex items-center gap-3">
                      <Bed className="w-4 h-4 text-muted-foreground" />
                      <div><p className="text-xs text-muted-foreground">Bedrooms</p><p className="text-sm font-medium text-foreground">{property.bedrooms}</p></div>
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <Bath className="w-4 h-4 text-muted-foreground" />
                    <div><p className="text-xs text-muted-foreground">Bathrooms</p><p className="text-sm font-medium text-foreground">{property.bathrooms}</p></div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Maximize className="w-4 h-4 text-muted-foreground" />
                    <div><p className="text-xs text-muted-foreground">Area</p><p className="text-sm font-medium text-foreground">{property.sqft} sqft</p></div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <div><p className="text-xs text-muted-foreground">Possession</p><p className="text-sm font-medium text-foreground">{property.possession}</p></div>
                  </div>
                </div>

                <div className="mb-10">
                  <h3 className="text-lg font-semibold text-foreground mb-4">About</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{property.description}</p>
                </div>

                <div className="mb-10">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Amenities</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {property.amenities.map((amenity) => (
                      <div key={amenity} className="flex items-center gap-2 text-sm text-foreground">
                        <CheckCircle className="w-3.5 h-3.5 text-muted-foreground" /> {amenity}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 border border-border rounded-lg flex items-center gap-3">
                  <Building2 className="w-4 h-4 text-muted-foreground" />
                  <div><p className="text-xs text-muted-foreground">Builder</p><p className="text-sm font-medium text-foreground">{property.builder}</p></div>
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-1">
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="sticky top-28">
                <div className="p-8 rounded-lg border border-border bg-card">
                  <h3 className="text-lg font-semibold text-card-foreground mb-6">Interested?</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="text" placeholder="Your Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className="w-full px-4 py-3 bg-background rounded-lg border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors" />
                    <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required className="w-full px-4 py-3 bg-background rounded-lg border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors" />
                    <input type="tel" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required className="w-full px-4 py-3 bg-background rounded-lg border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors" />
                    <textarea placeholder="Message (optional)" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={3} className="w-full px-4 py-3 bg-background rounded-lg border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 transition-colors resize-none" />
                    <button type="submit" className="w-full py-3.5 bg-foreground text-background rounded-lg text-sm font-medium hover:bg-foreground/90 transition-colors">Send Inquiry</button>
                  </form>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <button className="flex items-center justify-center gap-2 py-3 border border-border rounded-lg text-sm text-foreground hover:bg-muted transition-colors"><Phone className="w-3.5 h-3.5" /> Call</button>
                    <button className="flex items-center justify-center gap-2 py-3 border border-border rounded-lg text-sm text-foreground hover:bg-muted transition-colors"><MessageCircle className="w-3.5 h-3.5" /> WhatsApp</button>
                  </div>
                  <button className="w-full mt-3 flex items-center justify-center gap-2 py-3 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <Download className="w-3.5 h-3.5" /> Download Brochure
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default PropertyDetail;
