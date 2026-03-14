import { Github, Linkedin, Download, ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"

const techStack = [
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "TypeScript",
]

export function Hero() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Mobile Avatar - shown above content on mobile */}
          <div className="flex lg:hidden justify-center mb-4">
            <div className="relative">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-card border border-border flex items-center justify-center">
                    <span className="text-2xl sm:text-3xl font-bold text-primary">NU</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
            <div className="space-y-2">
              <p className="text-primary font-medium text-sm sm:text-base">Hello, I'm</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance">
                Najam Unnisa
              </h1>
              <p className="text-base sm:text-xl md:text-2xl text-muted-foreground font-medium">
                Full Stack Developer | Research-Oriented Engineer
              </p>
            </div>
            
            <p className="text-muted-foreground text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
              I build scalable full-stack applications using modern web technologies. 
              I enjoy designing efficient systems, clean user interfaces, and robust backend architectures.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <a href="#projects">
                  View Projects
                  <ArrowDown className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild className="w-full sm:w-auto">
                <a href="/Najam_Unnisa_Resume.pdf" target="_blank" rel="noopener noreferrer" id="resume">
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </div>

            <div className="flex gap-4 pt-2 justify-center lg:justify-start">
              <a
                href="https://github.com/Najam-Unnisa"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-card hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/in/najam-unnisa-522238204/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-card hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Desktop Avatar - shown on right side on larger screens */}
          <div className="hidden lg:flex justify-center">
            <div className="relative">
              <div className="w-72 h-72 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <div className="w-60 h-60 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full bg-card border border-border flex items-center justify-center">
                    <span className="text-6xl font-bold text-primary">NU</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack Badges */}
        <div className="mt-8 sm:mt-12 lg:mt-16 pt-6 sm:pt-8 border-t border-border">
          <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 text-center lg:text-left">Tech Stack</p>
          <div className="flex flex-wrap gap-2 sm:gap-3 justify-center lg:justify-start">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-card border border-border text-xs sm:text-sm font-medium text-foreground hover:border-primary/50 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
