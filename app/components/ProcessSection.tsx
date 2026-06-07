const steps = [
  {
    number: "01",
    title: "Tell Us About the Property",
    body: "Fill out the form or give us a call with basic information about the home and your situation. There is nothing special you need to prepare in advance.",
  },
  {
    number: "02",
    title: "We Review Your Situation",
    body: "We look at the property, the timeline, and any financial issues you are dealing with — taking the time to understand the full picture before offering any opinion.",
  },
  {
    number: "03",
    title: "We Explain Your Options",
    body: "We walk through possible paths, including whether selling, keeping the home, or resolving debt may make sense given your specific circumstances.",
  },
  {
    number: "04",
    title: "You Choose the Best Path Forward",
    body: "There is no pressure. You decide what works best for you and your family. We support whatever direction you choose — with no obligation.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-20 md:py-24 bg-navy">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-block bg-white/10 text-white/80 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
            What to Expect
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-5">
            Our Simple Process
          </h2>
          <p className="text-white/60 text-lg leading-relaxed">
            We keep things clear and simple — because you already have enough to
            think about.
          </p>
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors"
            >
              <div className="w-12 h-12 bg-gold rounded-xl flex items-center justify-center mb-5 font-bold text-white text-sm font-mono tracking-tight">
                {step.number}
              </div>
              <h3 className="font-serif font-semibold text-white text-lg mb-3 leading-tight">
                {step.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-gold text-white font-semibold px-8 py-4 rounded-xl hover:bg-gold-600 transition-all hover:shadow-lg hover:-translate-y-0.5"
          >
            Start the Conversation
          </a>
          <p className="text-white/40 text-sm mt-3">
            No commitment required.
          </p>
        </div>
      </div>
    </section>
  );
}
