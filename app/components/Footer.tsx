import { Home, Phone, Mail, MapPin } from "lucide-react";
import { BUSINESS } from "@/lib/config";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "How We Help", href: "#how-we-help" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Main footer grid */}
        <div className="grid md:grid-cols-3 gap-10 py-14 border-b border-white/10">

          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-gold rounded-xl flex items-center justify-center flex-shrink-0">
                <Home className="w-4 h-4 text-white" strokeWidth={2} />
              </div>
              <span className="font-serif font-bold text-xl text-white">
                {BUSINESS.name}
              </span>
            </div>
            <p className="text-white/55 leading-relaxed text-sm max-w-xs">
              {BUSINESS.tagline}
            </p>
          </div>

          {/* Contact column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/50 mb-5">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${BUSINESS.phone.replace(/\D/g, "")}`}
                  className="flex items-center gap-2.5 text-sm text-white/65 hover:text-gold transition-colors"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" strokeWidth={1.75} />
                  {BUSINESS.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="flex items-center gap-2.5 text-sm text-white/65 hover:text-gold transition-colors"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" strokeWidth={1.75} />
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-white/65">
                <MapPin className="w-4 h-4 flex-shrink-0" strokeWidth={1.75} />
                {BUSINESS.serviceArea}
              </li>
            </ul>
          </div>

          {/* Navigation column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/50 mb-5">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/65 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-8 space-y-3">
          <p className="text-xs text-white/35 leading-relaxed max-w-3xl">
            This website is for informational purposes only. Every
            homeowner&apos;s situation is different, and speaking with us does
            not create any obligation to sell your home. Results will vary based
            on individual circumstances. {BUSINESS.name} is not a law firm and
            does not provide legal or financial advice.
          </p>
          <p className="text-xs text-white/25">
            &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
