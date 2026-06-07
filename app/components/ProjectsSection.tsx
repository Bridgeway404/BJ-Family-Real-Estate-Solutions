const projects = [
  {
    id: 1,
    title: "Distressed Home Refresh",
    location: "Atlanta Area",
    description:
      "A property that needed repairs, cleanup, and a plan to bring it back to life. The homeowner was able to move forward with a fair outcome and without the stress of managing the renovations.",
    tag: "Renovation Project",
    tagColor: "bg-blue-50 text-blue-700 border-blue-100",
  },
  {
    id: 2,
    title: "As-Is Property Purchase",
    location: "Metro Atlanta",
    description:
      "A homeowner needed a straightforward solution without making repairs before selling. We were able to move quickly and handle the process from start to finish.",
    tag: "As-Is Sale",
    tagColor: "bg-green-50 text-green-700 border-green-100",
  },
  {
    id: 3,
    title: "Family Home Renovation",
    location: "Georgia",
    description:
      "A home improvement project supported by years of contracting experience, transforming a property that needed attention into a welcoming, livable home.",
    tag: "Full Renovation",
    tagColor: "bg-amber-50 text-amber-700 border-amber-100",
  },
];

function PhotoPlaceholder({ label }: { label: "Before" | "After" }) {
  const isBefore = label === "Before";
  return (
    <div
      className={`flex flex-col items-center justify-center flex-1 min-h-[120px] ${
        isBefore ? "bg-gray-100" : "bg-gray-50"
      }`}
    >
      <svg
        className="w-9 h-9 text-gray-300 mb-1.5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.25}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 22V12h6v10"
        />
      </svg>
      <span className="text-xs text-gray-400 font-medium">{label}</span>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-block bg-navy/5 text-navy text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
            Our Work
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy mb-5">
            Past Homes and Projects
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Photos and examples from completed projects, renovations, and homes
            the family has worked on will be added here as the business grows.
          </p>
        </div>

        {/* Project cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Before / After photos */}
              <div className="flex h-44 border-b border-gray-100">
                <div className="flex flex-col flex-1">
                  <div className="bg-navy text-white text-[10px] font-bold uppercase tracking-widest text-center py-1.5">
                    Before
                  </div>
                  <PhotoPlaceholder label="Before" />
                </div>
                <div className="w-px bg-white" />
                <div className="flex flex-col flex-1">
                  <div className="bg-gold text-white text-[10px] font-bold uppercase tracking-widest text-center py-1.5">
                    After
                  </div>
                  <PhotoPlaceholder label="After" />
                </div>
              </div>

              {/* Card details */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${project.tagColor}`}
                  >
                    {project.tag}
                  </span>
                  <span className="text-xs text-gray-400">
                    {project.location}
                  </span>
                </div>
                <h3 className="font-serif font-semibold text-navy text-lg mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  {project.description}
                </p>
                <p className="text-xs text-gray-400 italic pt-3 border-t border-gray-100">
                  Replace this card with real project details and photos.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
