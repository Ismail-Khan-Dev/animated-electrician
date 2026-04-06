import { ArrowUp, Instagram, Linkedin, Facebook } from 'lucide-react';

interface FooterProps {
  className?: string;
}

export default function Footer({ className = '' }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { label: 'Residential', href: '#services' },
      { label: 'Panel Upgrades', href: '#services' },
      { label: 'Smart Home', href: '#services' },
      { label: 'EV Charging', href: '#services' },
      { label: 'Commercial', href: '#services' },
    ],
    company: [
      { label: 'About Us', href: '#about' },
      { label: 'Our Work', href: '#work' },
      { label: 'Testimonials', href: '#about' },
      { label: 'Contact', href: '#contact' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'License Info', href: '#' },
    ],
  };

  return (
    <footer className={`relative bg-dark-bg border-t border-border/30 ${className}`}>
      <div className="w-full px-6 lg:px-12 xl:px-24 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="#" className="font-display font-bold text-2xl tracking-tight text-text-primary block mb-4">
              VOLTCRAFT
            </a>
            <p className="font-body text-text-secondary leading-relaxed mb-6 max-w-sm">
              Premium electrical services for residential and commercial clients. 
              Code-compliant, clean, and built to last.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-dark-card border border-border/50 rounded-full flex items-center justify-center text-text-secondary hover:text-gold hover:border-gold/50 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-dark-card border border-border/50 rounded-full flex items-center justify-center text-text-secondary hover:text-gold hover:border-gold/50 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-dark-card border border-border/50 rounded-full flex items-center justify-center text-text-secondary hover:text-gold hover:border-gold/50 transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-accent text-xs uppercase tracking-[0.15em] text-gold mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="font-body text-text-secondary hover:text-text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-accent text-xs uppercase tracking-[0.15em] text-gold mb-6">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="font-body text-text-secondary hover:text-text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-accent text-xs uppercase tracking-[0.15em] text-gold mb-6">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="font-body text-text-secondary hover:text-text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-body text-sm text-text-secondary">
            © {currentYear} Voltcraft Electrical Co. All rights reserved.
          </div>
          <div className="font-accent text-xs uppercase tracking-[0.1em] text-text-secondary">
            License #EC-12345678
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gold text-dark-bg rounded-full flex items-center justify-center shadow-gold hover:shadow-gold-lg transition-all duration-300 hover:-translate-y-1 z-50"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
}
