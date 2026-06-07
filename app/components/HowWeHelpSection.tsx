import { Home, Key, FileText, ArrowUpRight } from "lucide-react";

const helpCards = [
  {
    icon: Home,
    title: "Sell Your Home As-Is",
    body: "If the property needs repairs or you need to move quickly, we may be able to make a fair as-is offer without requiring you to clean up, renovate, or make repairs.",
    accent: "bg-blue-50 text-blue-600",
    border: "border-blue-100",
  },
  {
    icon: Key,
    title: "Explore Ways to Keep Your Home",
    body: "Selling is not always the only option. We can talk through your situation and help you understand whether there may be a path to keeping the home that works for you.",
    accent: "bg-green-50 text-green-600",
    border: "border-green-100",
  },
  {
    icon: FileText,
    title: "Resolve Property Debt",
    body: "If you are dealing with liens, back taxes, missed payments, or other property-related debt, we can help you think through possible solutions and understand your position.",
    accent: "bg-amber-50 text-amber-600",
    border: "border-amber-100",
  },
  {
    icon: ArrowUpRight,
    title: "Create a Fresh Start",
    body: "For some families, the best option is a clean exit that allows them to move forward without the weight of the property or related debt continuing to affect their lives.",
    accent: "bg-purple-50 text-purple-600",
    border: "border-purple-100",
  },
];

export default function HowWeHelpSection() {
  return (
    <section id="how-we-help" className="py-20 md:py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-block bg-gold/10 border border-gold/25 text-gold-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
            Your Options
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-5">
            How We Can Help
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Every homeowner&apos;s situation is different. We take time to
            understand what you are facing and help identify the path that makes
            the most sense for you and your family.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 gap-6">
          {helpCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group"
              >
                <div
                  className={`w-12 h-12 ${card.accent} rounded-xl flex items-center justify-center mb-5 border ${card.border}`}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <h3 className="font-serif font-semibold text-navy text-xl mb-3">
                  {card.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{card.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
