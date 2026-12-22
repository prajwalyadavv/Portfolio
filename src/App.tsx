import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import About from '@/components/About/AboutSection'
import Contact from '@/components/Contact/ContactSection'
import Experience from '@/components/Experience/ExperienceSection'
import Home from '@/components/Home/HomeSection'
import NavigationBar from '@/components/NavBar/NavigationBar'
import Projects from '@/components/Projects/ProjectSection'
import Skills from './components/Skills/SkillsSection'
import { ThemeProvider } from '@/components/theme-provider'

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="portfolio-theme">
      <NavigationBar />
      <main>
        <Home />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Analytics />
      <SpeedInsights />
    </ThemeProvider>
  )
}

export default App