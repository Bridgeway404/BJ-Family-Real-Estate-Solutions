import { CheckCircle } from "lucide-react";

const checklist = [
  "No obligation to sell",
  "No pressure tactics",
  "Clear, honest communication",
  "As-is property options available",
  "Respectful conversations throughout",
  "Family-backed real estate experience",
];

export default function ReassuranceSection() {
  return (
    <section className="py-20 md:py-24 bg-cream">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="grid md:grid-cols-2">

            {/* Left: copy */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="inline-block bg-gold/10 border border-gold/25 text-gold-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
                Our Commitment
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-5 leading-tight">
                A Respectful,<br className="hidden sm:block" /> No-Pressure
                Conversation
              </h2>
              <p className="text-gray-600 leading-relaxed text-base md:text-lg">
                We understand that financial issues involving a home can feel
                overwhelming and personal. Our goal is not to pressure you. Our
                goal is to listen, understand the situation, and help you see
                the options that may be available to you.
              </p>
            </div>

            {/* Right: checklist on navy bg */}
            <div className="bg-navy p-8 md:p-12 flex items-center">
              <div className="w-full">
                <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-6">
                  What you can expect from us
                </p>
                <ul className="space-y-4">
                  {checklist.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle
                        className="w-5 h-5 text-gold flex-shrink-0"
                        strokeWidth={2}
                      />
                      <span className="text-white font-medium text-sm md:text-base">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
