import { Users, Wrench, Heart } from "lucide-react";

const trustCards = [
  {
    icon: Users,
    title: "Family Real Estate Background",
    body: "Backed by family experience in real estate sales, home buying, and property transactions. Our mother and sister are licensed agents; our father is a contractor with decades of hands-on experience.",
  },
  {
    icon: Wrench,
    title: "Contracting and Renovation Knowledge",
    body: "We understand repairs, distressed properties, and renovation costs from the inside out — which means we can give you an honest, informed assessment of your property's situation.",
  },
  {
    icon: Heart,
    title: "Homeowner-First Approach",
    body: "We focus on helping you understand your options before asking you to make any decision. Our goal is to make sure you feel informed and in control throughout the entire conversation.",
  },
];

export default function TrustSection() {
  return (
    <section id="trust" className="py-20 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-block bg-navy/5 text-navy text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
            Our Background
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-5">
            Built on Real Estate Experience You Can Trust
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Legacy Home Solutions is built on years of family experience in real
            estate, contracting, home renovations, buying, selling, and
            improving homes. Our goal is simple: help homeowners understand
            their options when the property, the mortgage, or the debt has
            become too much to handle alone.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {trustCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group bg-cream rounded-2xl p-7 border border-cream-dark hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                <div className="w-12 h-12 bg-navy rounded-xl flex items-center justify-center mb-5 group-hover:bg-gold transition-colors duration-200">
                  <Icon className="w-5 h-5 text-white" strokeWidth={1.75} />
                </div>
                <h3 className="font-serif font-semibold text-navy text-xl mb-3">
                  {card.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {card.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
