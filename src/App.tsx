import { ModeToggle } from '@/components/mode-toggle'
import { ThemeProvider } from '@/components/theme-provider'

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="portfolio-theme">
      <main className="min-h-screen flex items-center justify-center p-6">
        <div className="bg-card text-card-foreground border-4 border-foreground p-8 shadow-[6px_6px_0px_var(--foreground)] max-w-md w-full">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs font-black uppercase tracking-wider bg-foreground text-background px-2.5 py-1">
              Module 2 Live
            </span>
            <ModeToggle />
          </div>
          <h1 className="mt-4 font-mono text-3xl font-black uppercase tracking-tight">
            Design System Ready
          </h1>
          <p className="mt-2 text-muted-foreground font-medium">
            Click the Sun/Moon button to switch between Retro Manila Paper and Aged Espresso Journal themes.
          </p>
        </div>
      </main>
    </ThemeProvider>
  )
}

export default App