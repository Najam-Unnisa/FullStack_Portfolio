const experiences = [
  {
    title: "Web Development Intern",
    company: "Skills Development Hub",
    period: "Dec 2025 – Present",
    responsibilities: [
      "Developing full-stack applications using React, Next.js, Node.js, and Express.js",
      "Building RESTful APIs and integrating SQL databases with Sequelize",
      "Optimizing application performance and debugging complex issues",
    ],
  },
  {
    title: "Web Development Intern",
    company: "Luminate Web Solutions",
    period: "Sept 2025 – Nov 2025",
    responsibilities: [
      "Developed frontend features using React, HTML, CSS, and JavaScript",
      "Assisted in backend development with Node.js and Express.js",
      "Integrated APIs with databases",
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-12 sm:py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">
            Work Experience
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
            My professional journey in web development
          </p>
        </div>

        <div className="relative">
          {/* Timeline line - hidden on mobile, shown from md breakpoint */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-px top-0 bottom-0 w-0.5 bg-border" />

          <div className="space-y-6 md:space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={exp.company}
                className={`relative flex flex-col md:flex-row gap-4 md:gap-8 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot - hidden on mobile */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background" />

                {/* Content */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                  <div className="p-4 sm:p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300">
                    <div className="flex flex-col gap-2 mb-4">
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-foreground">{exp.title}</h3>
                        <p className="text-primary font-medium text-sm sm:text-base">{exp.company}</p>
                      </div>
                      <span className="text-xs sm:text-sm text-muted-foreground">
                        {exp.period}
                      </span>
                    </div>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Spacer for the other side */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
