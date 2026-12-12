
import { useState } from 'react'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#About' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [activeSection, setActiveSection] = useState('#home')

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-gradient-to-r from-[#3D66D2] via-[#071F5D] to-[#831496] shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 md:px-8">
        {/* Logo */}
        <a
          href="#home"
          onClick={() => setActiveSection('#home')}
          className="rounded-md bg-black px-3 py-1.5 transition-transform duration-300 hover:scale-105"
        >
          <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-lg font-extrabold text-transparent md:text-xl">
            UINIC 8.0
          </span>
        </a>

        {/* Navigation */}
        <nav className="flex items-center gap-3 sm:gap-5 md:gap-7">
          {navItems.map((item) => {
            const isActive = activeSection === item.href

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveSection(item.href)}
                className={`relative py-1.5 text-xs font-semibold transition-colors duration-300 sm:text-sm ${
                  isActive
                    ? 'text-violet-200'
                    : 'text-white hover:text-violet-200'
                } after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-violet-300 after:transition-all after:duration-300 ${
                  isActive
                    ? 'after:w-full'
                    : 'after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>
      </div>
    </header>
  )
}