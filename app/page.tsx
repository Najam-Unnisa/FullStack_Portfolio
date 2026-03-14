import {
  Navbar,
  Hero,
  Skills,
  Projects,
  Experience,
  Education,
  Contact,
  Footer,
} from "@/components/portfolio"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Projects />
      <Experience />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </main>
  )
}
