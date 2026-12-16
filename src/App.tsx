import About from '@/components/About/AboutSection'
import Home from '@/components/Home/HomeSection'
import NavigationBar from '@/components/NavBar/NavigationBar'
import { ThemeProvider } from '@/components/theme-provider'

function App() {
  return (
     <ThemeProvider defaultTheme="light" storageKey="portfolio-theme">
      <NavigationBar />
      <main>
        <Home />
        <About />
      </main>
    </ThemeProvider>
  )
}

export default App