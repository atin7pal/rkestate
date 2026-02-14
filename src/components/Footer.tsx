import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border">
      <div className="container mx-auto px-6 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <span className="text-lg font-semibold text-foreground">RK Estate</span>
            <p className="text-sm text-muted-foreground mt-4 max-w-sm leading-relaxed">
              Premium real estate experiences. We help you find the perfect property that matches your lifestyle.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-medium uppercase tracking-wider text-foreground mb-5">Navigate</h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "Properties", path: "/properties" },
                { label: "Blog", path: "/blog" },
                { label: "Events", path: "/events" },
                { label: "About", path: "/about" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <Link key={link.path} to={link.path} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-medium uppercase tracking-wider text-foreground mb-5">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <span>42 Premium Avenue, Bandra West</span>
              <span>Mumbai 400050</span>
              <a href="mailto:hello@rkestate.in" className="hover:text-foreground transition-colors">hello@rkestate.in</a>
              <a href="tel:+919876543210" className="hover:text-foreground transition-colors">+91 98765 43210</a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">© 2026 RK Estate. All rights reserved.</p>
          <div className="flex gap-6">
            {["Instagram", "LinkedIn", "Twitter"].map((s) => (
              <a key={s} href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
                {s} <ArrowUpRight className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
