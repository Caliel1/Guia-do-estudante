import { useState } from 'react'

interface HeaderProps {
  onNavClick: (id: string) => void
}

const navLinks = [
  { label: 'Início',     id: 'home'     },
  { label: 'Serviços',   id: 'services' },
  { label: 'Calendário', id: 'calendar' },
  { label: 'Links',      id: 'links'    },
  { label: 'FAQ',        id: 'faq'      },
]

export default function Header({ onNavClick }: HeaderProps) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-stone-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#2d5016] flex items-center justify-center text-white font-bold text-sm">
            U
          </div>
          <span className="font-bold text-stone-800 tracking-tight text-lg leading-none">
            Guia do Estudante<br />
            <span className="text-xs font-normal text-stone-500 tracking-widest uppercase">UNAMA</span>
          </span>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-1">
          {navLinks.map((l) => (
            <button
              key={l.id}
              onClick={() => onNavClick(l.id)}
              className="px-3 py-1.5 text-sm text-stone-600 hover:text-[#2d5016] hover:bg-stone-100 rounded-md transition-colors"
            >
              {l.label}
            </button>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-stone-700 text-xl"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-stone-100 bg-white px-4 pb-3">
          {navLinks.map((l) => (
            <button
              key={l.id}
              onClick={() => { onNavClick(l.id); setOpen(false) }}
              className="block w-full text-left px-2 py-2 text-sm text-stone-700 hover:text-[#2d5016]"
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
