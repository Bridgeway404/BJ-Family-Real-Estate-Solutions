import { ArrowRight, Shield, CheckCircle } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="pt-24 md:pt-32 pb-16 md:pb-24 bg-gradient-to-b from-cream to-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Text content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/25 text-gold-700 rounded-full px-4 py-1.5 text-sm font-semibold mb-7">
              <span className="w-1.5 h-1.5 bg-gold rounded-full inline-block"></span>
              Family-Backed Real Estate Solutions
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-navy leading-[1.15] mb-6 text-balance">
              Helping Homeowners Find a Way Forward
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-lg">
              If you are behind on payments, facing foreclosure, dealing with
              property debt, or simply need to sell your home quickly — our
              family-backed team can help you understand your options and move
              forward with confidence.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-7">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-navy text-white font-semibold px-7 py-4 rounded-xl hover:bg-navy-600 transition-all hover:shadow-lg hover:-translate-y-0.5 text-base"
              >
                Get Help With My Home
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#how-we-help"
                className="inline-flex items-center justify-center gap-2 border-2 border-navy text-navy font-semibold px-7 py-4 rounded-xl hover:bg-navy hover:text-white transition-all text-base"
              >
                See How We Can Help
              </a>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Shield className="w-4 h-4 text-gold flex-shrink-0" />
              <span>
                No pressure. No obligation. Just a conversation about your
                options.
              </span>
            </div>
          </div>

          {/* Property card placeholder */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              {/* Image placeholder */}
              <div className="h-56 md:h-64 bg-gradient-to-br from-navy/8 to-navy/16 flex flex-col items-center justify-center relative">
                <svg
                  className="w-20 h-20 text-navy/20 mb-3"
                  viewBox="0 0 80 80"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M40 8L74 36H66V72H14V36H6L40 8Z"
                    fill="currentColor"
                    opacity="0.6"
                  />
                  <path
                    d="M30 72V50H50V72"
                    fill="white"
                    opacity="0.5"
                  />
                  <rect x="44" y="40" width="14" height="16" fill="white" opacity="0.4" />
                </svg>
                <span className="text-navy/35 text-sm font-medium">
                  Property photo — replace with real image
                </span>
              </div>

              {/* Card info */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-xs font-semibold text-gold uppercase tracking-wider mb-0.5">
                      Metro Atlanta Area
                    </p>
                    <p className="font-serif font-semibold text-navy text-lg leading-tight">
                      Family Home — As-Is Sale
                    </p>
                  </div>
                  <span className="flex-shrink-0 bg-green-50 text-green-700 text-xs font-semibold px-3 py-1 rounded-full border border-green-100">
                    Resolved
                  </span>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Homeowner found a clean path forward without renovations,
                  repairs, or agent fees.
                </p>
              </div>
            </div>

            {/* Trust badge */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg px-4 py-3 border border-gray-100 flex items-center gap-3 max-w-[220px]">
              <div className="w-9 h-9 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-4 h-4 text-gold" />
              </div>
              <div>
                <p className="text-xs font-bold text-navy leading-tight">
                  No-Pressure Approach
                </p>
                <p className="text-xs text-gray-500 leading-tight">
                  Homeowner-first conversations
                </p>
              </div>
            </div>

            {/* Checklist badge */}
            <div className="absolute -top-3 -right-3 bg-navy text-white rounded-xl shadow-lg px-4 py-3 hidden md:block">
              <p className="text-xs font-semibold text-white/70 mb-2 uppercase tracking-wide">
                We can help if you are
              </p>
              {[
                "Behind on payments",
                "Facing foreclosure",
                "Dealing with property debt",
              ].map((item) => (
                <div key={item} className="flex items-center gap-1.5 mb-1">
                  <CheckCircle className="w-3 h-3 text-gold flex-shrink-0" />
                  <span className="text-xs text-white/80">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
