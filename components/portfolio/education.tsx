import { GraduationCap } from "lucide-react"

const education = [
  {
    degree: "M.Tech in Computer Science Engineering",
    institution: "Deccan College of Engineering & Technology, Osmania University",
    year: "Expected Graduation: 2026",
  },
  {
    degree: "B.E in Information Technology",
    institution: "Muffakham Jah College of Engineering & Technology, Osmania University",
    year: "2022",
  },
  {
    degree: "Diploma in Information Technology",
    institution: "Kamala Nehru Polytechnic for Women, SBTET",
    year: "2018",
  },
]

export function Education() {
  return (
    <section id="education" className="py-12 sm:py-16 lg:py-20 bg-card/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">
            Education
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
            My academic background and qualifications
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {education.map((edu) => (
            <div
              key={edu.degree}
              className="p-4 sm:p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <span className="text-xs sm:text-sm text-muted-foreground">{edu.year}</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2 text-balance text-sm sm:text-base">
                {edu.degree}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {edu.institution}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
