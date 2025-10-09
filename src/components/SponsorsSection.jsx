"use client"

import { useState, useEffect } from "react"
import { Button } from "../ui/button"

export function SponsorsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const produits = [
    {
      name: "Sam du Barça",
      logo: "/sam.jpg",
      category: "Humouriste",
    },
    {
      name: "Gros & Metis",
      logo: "/grosmetis.jpg",
      category: "Humouriste",
    },
    {
      name: "Président Djangou",
      logo: "/djangou.jpg",
      category: "Humouriste vestimentaire",
    },
    {
      name: "Fanicko",
      logo: "/fanicko2.jpg",
      category: "Artiste musical",
    },
    // {
    //   name: "Adidas",
    //   logo: "/adidas-logo.png",
    //   category: "Sportswear",
    // },
    // {
    //   name: "Orange",
    //   logo: "/orange-telecom-logo.jpg",
    //   category: "Télécommunications",
    // },
  ]

  const sponsors = [
    {
      name: "HECM",
      logo: "/hecm.jpg",
    },
    {
      name: "La SOBEBRA",
      logo: "/sobebra.png",
    },
    {
      name: "UCAO-UP",
      logo: "/ucaoup.jpg",
    },
    {
      name: "EACEP",
      logo: "/eacep.jpg",
    },
    {
      name: "MTN",
      logo: "/mtn.jpg",
    },
    {
      name: "LA PARAKOISE",
      logo: "/laparakoise.jpg",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.ceil(produits.length / 3))
    }, 5000) // Change every 5 seconds

    return () => clearInterval(interval)
  }, [produits.length])

  const getVisibleProduits = () => {
    const produitsPerSlide = 2
    const startIndex = currentIndex * produitsPerSlide
    return produits.slice(startIndex, startIndex + produitsPerSlide)
  }

  return (
    <section className="py-10 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Ils nous font "confiance"</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ils nous font confiance pour leurs événements
          </p>
          <div className="flex items-center justify-center mt-8">
            <div className="h-1 w-12 sm:w-20 bg-gradient-to-r from-transparent to-red-600 animate-pulse"></div>
            <div className="h-3 w-3 bg-red-600 rounded-full mx-4 animate-bounce"></div>
            <div className="h-1 w-12 sm:w-20 bg-gradient-to-l from-transparent to-red-600 animate-pulse"></div>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div className="flex justify-center items-center space-x-8 transition-all duration-500 ease-in-out">
            {getVisibleProduits().map((produit, index) => (
              <div
                key={`${currentIndex}-${index}`}
                className="group flex flex-col items-center p-8 rounded-lg border border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-lg bg-card min-w-[200px] animate-fade-in"
              >
                <img
                  src={produit.logo || "/placeholder.svg"}
                  alt={`Logo ${produit.name}`}
                  className="h-60 w-auto object-contain mb-4 grayscale group-hover:grayscale-0 transition-all duration-300"
                />
                <h3 className="text-lg font-semibold text-primary text-center">{produit.name}</h3>
                <p className="text-sm text-muted-foreground text-center mt-2">{produit.category}</p>
              </div>
            ))}
          </div>

          {/* Carousel indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: Math.ceil(produits.length / 3) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${index === currentIndex ? "bg-primary" : "bg-primary/30"
                  }`}
              />
            ))}
          </div>
        </div>

        {/* Section sponsors statique */}
        <div className="mt-16">
          {/* <h3 className="text-2xl font-bold text-primary text-center mb-8">Nos Sponsors</h3> */}
          <div className="flex justify-center items-center flex-wrap gap-8">
            {sponsors.map((sponsor, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-6 rounded-lg  hover:border-primary/30 transition-all duration-300 hover:shadow-lg bg-card"
              >
                <img
                  src={sponsor.logo || "/placeholder.svg"}
                  alt={`Logo ${sponsor.name}`}
                  className="h-25 w-auto object-contain mb-3 transition-all duration-300"
                />
                {/* <h4 className="text-base font-semibold text-primary text-center">{sponsor.name}</h4> */}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 max-w-xl mx-auto">
            <h3 className="text-xl font-bold text-primary mb-3">Devenir Partenaire</h3>
            <p className="text-muted-foreground mb-4">
              Rejoignez nos partenaires et bénéficiez d'une visibilité exceptionnelle lors de nos événements
            </p>
            <a
              href="https://wa.me/22969903214"
              className="inline-block"
            >
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto">
                Collaborer avec nous
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}