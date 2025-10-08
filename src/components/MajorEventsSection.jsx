
"use client"

import { Card, CardContent } from "../ui/card"
import { Button } from "../ui/button"
import { Star, MapPin, Users, Calendar, Trophy } from "lucide-react"
import { useState, useEffect } from "react"

export function MajorEventsSection() {
  const [currentEventIndex, setCurrentEventIndex] = useState(0)

  // Auto-slide pour les grands événements (carrousel automatique)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentEventIndex((prev) => (prev + 1) % majorEvents.length)
    }, 4000) // Change toutes les 4 secondes
    return () => clearInterval(interval)
  }, [])

  const majorEvents = [
    {
      title: "Quand Parakou Rap",
      year: "2023",
      location: "Place TABERA, Parakou",
      attendance: "5,000+ spectateurs",
      // description:
      //   "Le plus grand festival de rap Parakois. Organisation complète de la logistique, coordination des artistes et gestion technique.",
      highlights: ["10+ artistes", "Production TV", "Streaming live"],
      image: "/prkrap2.jpg",
    },
    {
      title: "Parakou C'est le Futur",
      year: "2024",
      location: "Place TABERA, Parakou",
      attendance: "5,000+ spectateurs",
      // description:
      //   "Festival innovant mêlant musique électronique et nouvelles technologies. Conception scénographique et coordination artistique.",
      highlights: ["Réalité virtuelle", "Hologrammes", "DJ sets exclusifs"],
      image: "/prkrap3.jpg",
    },
    {
      title: "Fem'Art",
      year: "2023",
      location: "Place TABERA, Parakou",
      attendance: "5,000+ spectateurs",
      // description:
      //   "Festival familial célébrant la diversité musicale. Organisation d'ateliers, concerts et animations pour tous les âges.",
      highlights: ["Multi-générationnel", "Ateliers créatifs", "Scènes multiples"],
      image: "/femart2.png",
    },
  ]

  const currentEvent = majorEvents[currentEventIndex]

  return (
    <section id="Highlight" className="py-20 bg-gray-200 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Star className="h-8 w-8 text-red-600 mr-3 animate-pulse" />
            <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
              Nos Highlights
            </h2>
          </div>
          <p className="text-lg text-black max-w-2xl mx-auto leading-relaxed">
            Nos réalisations les plus prestigieuses qui ont marqué la scène musicale Parakoise
          </p>
          
          {/* Trait stylé animé */}
          <div className="flex items-center justify-center mt-8">
            <div className="h-1 w-12 sm:w-20 bg-gradient-to-r from-transparent to-red-600 animate-pulse"></div>
            <div className="h-3 w-3 bg-red-600 rounded-full mx-4 animate-bounce"></div>
            <div className="h-1 w-12 sm:w-20 bg-gradient-to-l from-transparent to-red-600 animate-pulse"></div>
          </div>
        </div>

        <div className="relative mb-12">
          {/* Carrousel automatique sans boutons */}
          <div className="max-w-5xl mx-auto">
            <div className="overflow-hidden rounded-xl shadow-2xl">
              <div 
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentEventIndex * 100}%)` }}
              >
                {majorEvents.map((event, index) => (
                  <div key={index} className="w-full flex-shrink-0 relative group">
                    <div className="bg-gray-900 rounded-xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border border-red-600/20">
                      {/* Badge événement majeur */}
                      <div className="absolute top-4 right-4 z-10 bg-red-600 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg animate-pulse">
                        HIGHLIGHT
                      </div>
                      
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                        <div className="relative overflow-hidden group">
                          <img
                            src={event.image || "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=500&fit=crop"}
                            alt={event.title}
                            className="w-full h-64 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
                          
                          {/* Badge année avec style amélioré */}
                          <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                            {event.year}
                          </div>
                          
                          {/* Badge spectateurs en bas */}
                          <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm">
                            {event.attendance}
                          </div>
                        </div>

                        <div className="p-6 lg:p-8 flex flex-col justify-center space-y-6 relative">
                          {/* Décoration d'angle */}
                          <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 transform rotate-45 translate-x-8 -translate-y-8 opacity-10"></div>
                          
                          <h3 className="text-2xl lg:text-3xl font-bold text-red-500 hover:text-red-400 transition-colors duration-300">
                            {event.title}
                          </h3>

                          {/* Informations avec icônes stylées */}
                          <div className="space-y-4">
                            <div className="flex items-center p-3 bg-gray-800 rounded-lg hover:bg-red-900/20 transition-colors duration-300">
                              <div className="bg-red-600 p-2 rounded-full mr-3">
                                <MapPin className="h-5 w-5 text-white" />
                              </div>
                              <span className="text-gray-300 font-medium">{event.location}</span>
                            </div>
                            <div className="flex items-center p-3 bg-gray-800 rounded-lg hover:bg-red-900/20 transition-colors duration-300">
                              <div className="bg-red-600 p-2 rounded-full mr-3">
                                <Users className="h-5 w-5 text-white" />
                              </div>
                              <span className="text-gray-300 font-medium">{event.attendance}</span>
                            </div>
                          </div>

                          <p className="text-gray-300 text-lg leading-relaxed">
                            {event.description}
                          </p>

                          <div className="space-y-4">
                            <h4 className="text-lg font-bold text-red-500 flex items-center">
                              <Trophy className="h-5 w-5 mr-2" />
                              Points forts :
                            </h4>
                            <div className="flex flex-wrap gap-3">
                              {event.highlights.map((highlight, idx) => (
                                <span
                                  key={idx}
                                  className="bg-red-600/20 text-red-400 px-4 py-2 rounded-full text-sm font-medium border border-red-600/30 hover:bg-red-600/30 hover:text-red-300 transition-all duration-300 transform hover:scale-105 cursor-default shadow-sm"
                                >
                                  ✨ {highlight}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* <div className="pt-4">
                            <a 
                              href="/billeterie" 
                              className="inline-block"
                            >
                              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto">
                                🎫 Prendre son ticket
                              </Button>
                            </a>
                          </div> */}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Indicateurs simples sans navigation manuelle */}
            <div className="flex justify-center mt-8 space-x-3">
              {majorEvents.map((_, index) => (
                <div
                  key={index}
                  className={`w-4 h-4 rounded-full transition-all duration-300 ${
                    index === currentEventIndex 
                      ? 'bg-red-600 scale-125 shadow-lg' 
                      : 'bg-red-300 hover:bg-red-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
