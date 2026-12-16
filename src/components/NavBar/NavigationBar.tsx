import { useState } from 'react'
import { CgMenu } from 'react-icons/cg'
import { X } from 'lucide-react'
import { ModeToggle } from '@/components/mode-toggle'
import NavButton from './NavButton'

const navItems = [
  { name: 'Home', linkTo: 'home' },
  { name: 'About', linkTo: 'about' },
  { name: 'Skills', linkTo: 'skills' },
  { name: 'Experience', linkTo: 'experience' },
  { name: 'Projects', linkTo: 'projects' },
  { name: 'Contact', linkTo: 'contact' },
]

export default function NavigationBar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen((prev) => !prev)
  const closeMenu = () => setIsOpen(false)

  return (
    <nav className="fixed w-full top-0 flex px-6 md:px-16 h-16 bg-background text-foreground justify-between items-center border-b-4 border-foreground z-50 transition-colors duration-300">
      {/* Neo-brutalist Brand Logo */}
      <div className="font-mono font-black text-2xl border-3 border-foreground bg-card text-foreground px-3 py-0.5 shadow-[3px_3px_0px_0px_var(--foreground)] tracking-tighter select-none">
        P_
      </div>

      {/* Desktop Navigation & Theme Toggle */}
      <div className="flex items-center gap-6">
        <ul className="hidden lg:flex space-x-2 items-center">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavButton linkTo={item.linkTo}>{item.name}</NavButton>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <ModeToggle />
        </div>
      </div>

      {/* Mobile Theme Toggle & Menu Trigger */}
      <div className="flex items-center gap-3 lg:hidden">
        <ModeToggle />
        <button
          type="button"
          onClick={toggleMenu}
          className="border-2 border-foreground bg-card p-1.5 shadow-[2px_2px_0px_0px_var(--foreground)] hover:bg-foreground hover:text-background hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_0px_var(--foreground)] active:translate-x-0 active:translate-y-0 active:shadow-none transition-all text-foreground size-9 flex items-center justify-center rounded-none"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={20} /> : <CgMenu size={22} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-[60px] left-0 w-full bg-background border-b-4 border-foreground flex flex-col items-stretch py-4 px-6 gap-2 z-10 shadow-[0_4px_0px_0px_var(--foreground)] lg:hidden">
          {navItems.map((item) => (
            <NavButton onClick={closeMenu} key={item.name} linkTo={item.linkTo}>
              {item.name}
            </NavButton>
          ))}
        </div>
      )}
    </nav>
  )
}