import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "SD Hub Admin Module (ERP System)",
    description:
      "A full-stack ERP admin system built to manage the entire student lifecycle from enquiry to certification, including lead management, attendance tracking, exam modules, and analytics dashboards.",
    techStack: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Recharts"],
    features: [
      "Student and lead management",
      "Attendance and exam tracking",
      "Interactive analytics dashboards",
      "Database integration with Supabase and PostgreSQL",
    ],
    github: "https://github.com/Najam-Unnisa/SDHUB-M-ERP-CRM",
    demo: "https://sdhub-m-erp-crm.vercel.app/",
  },
  {
    title: "SD Hub Template Vault",
    description:
      "A template management system with a file-manager-style interface where domains act as folders and templates behave like editable files with full CRUD operations.",
    techStack: ["React.js", "Tailwind CSS", "JavaScript (ES6)", "Supabase", "PostgreSQL"],
    features: [
      "Domain folder structure",
      "Template editor interface",
      "CRUD operations",
      "Supabase database integration",
    ],
    github: "https://github.com/Najam-Unnisa/SDHUB_TEMPLATE_VAULT",
    demo: "https://ezy.is/login",
  },
  {
    title: "HireFast – Recruitment Platform Landing Page",
    description:
      "A modern responsive landing page for a recruitment platform built using component-based architecture and type-safe frontend development with TypeScript.",
    techStack: ["React.js", "TypeScript", "Tailwind CSS"],
    features: [
      "Responsive UI",
      "Modular components",
      "Type-safe frontend logic",
    ],
    github: "https://github.com/Najam-Unnisa/hire-fast",
    demo: "https://hirefast.pro/",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-12 sm:py-16 lg:py-20 bg-card/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">
            Featured Projects
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
            A selection of projects I've worked on, showcasing my skills in full-stack development
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group p-4 sm:p-6 lg:p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
                <div className="lg:col-span-2 space-y-3 sm:space-y-4">
                  <div className="flex items-start justify-between gap-2 sm:gap-4">
                    <h3 className="text-base sm:text-xl lg:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs sm:text-sm text-muted-foreground shrink-0">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded-full bg-primary/10 text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-2">
                    <Button variant="outline" size="sm" asChild className="w-full sm:w-auto">
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        GitHub
                      </a>
                    </Button>
                    <Button size="sm" asChild className="w-full sm:w-auto">
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="space-y-2 sm:space-y-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-border">
                  <h4 className="text-xs sm:text-sm font-semibold text-foreground uppercase tracking-wide">
                    Key Features
                  </h4>
                  <ul className="space-y-1.5 sm:space-y-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
