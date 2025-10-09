
"use client"

import { useState, useEffect } from "react"
import { Button } from "../ui/button"
import { Menu, X, Music } from "lucide-react"
import logo from '../assets/Laynoprodlogo.jpg'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    // { href: "/", label: "Accueil", isSection: false },
    // { href: "/#evenements", label: "Événements", isSection: true, sectionId: "evenements" },
    // { href: "/#grands-evenements", label: "Grands Événements", isSection: true, sectionId: "grands-evenements" },
    // { href: "/billeterie", label: "La Billeterie", isSection: false },
    // { href: "/admin", label: "Admin", isSection: false },
    { href: "/#parcours", label: "A propos", isSection: true, sectionId: "parcours" },
    { href: "/#accueil", label: "Evènements", isSection: true, sectionId: "accueil" },
    { href: "/#Highlight", label: "Highlight", isSection: true, sectionId: "Highlight" },
    { href: "/#contact", label: "Contact", isSection: true, sectionId: "contact" },
    
  ]

  // Fonction pour gérer le clic sur les sections
  const handleSectionClick = (e, item) => {
    if (item.isSection) {
      e.preventDefault()

      // Si on est déjà sur la page d'accueil
      if (window.location.pathname === '/') {
        const element = document.getElementById(item.sectionId)
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          })
        }
      } else {
        // Si on est sur une autre page, rediriger vers l'accueil avec hash
        window.location.href = item.href
      }
    }
  }

  // Gérer le scroll au chargement si il y a un hash dans l'URL
  useEffect(() => {
    const hash = window.location.hash
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.substring(1))
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          })
        }
      }, 500) // Délai pour que la page se charge complètement
    }
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-sm border-b border-primary">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center space-x-2">
            <div className="bg-primary p-2 rounded-lg h-20 w-20">
              {/* <Music className="h-6 w-6 text-white" /> */}
              <img src={logo} alt="Logo du site" />
              {/* <img src="./src/assets/Laynoprodlogo.jpg" alt="" /> */}
            </div>
            <span className="text-3xl font-bold text-red">LaynoProd</span>
            {/* <p>
              <span className="text-3xl font-bold text-white">Layno</span>
              <br /><span className="text-2xl font-bold text-white">Prod</span>
            </p> */}
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleSectionClick(e, item)}
                className="text-red text-xl hover:text-secondary transition-colors duration-300 font-medium"
              >
                {item.label}
              </a>
            ))}

          </nav>
          {/* CTA Button */}
          {/* <div className="hidden md:block">
            <a
                href="/admin"
                className="inline-block"
              >
                <Button className="bg-red hover:bg-secondary/90 text-white">Admin</Button>
              </a>
          </div> */}

          {/* Mobile Menu Button */}
          <button className="md:hidden bg-red text-white p-2 rounded" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-primary/20">
            <div className="flex flex-col space-y-4 pt-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    handleSectionClick(e, item)
                    setIsMenuOpen(false)
                  }}
                  className="text-red text-xl hover:text-secondary transition-colors duration-300"
                >
                  {item.label}
                </a>
              ))}

              {/* <a
                href="/admin"
                className="inline-block"
              >
                <Button className="bg-red hover:bg-secondary/90 text-white">Admin</Button>
              </a> */}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}