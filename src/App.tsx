import Home from '@/components/Home/HomeSection'
import NavigationBar from '@/components/NavBar/NavigationBar'
import { ThemeProvider } from '@/components/theme-provider'

function App() {
  return (
     <ThemeProvider defaultTheme="light" storageKey="portfolio-theme">
      <NavigationBar />
      <main>
        <Home />
      </main>
    </ThemeProvider>
  )
}

export default App