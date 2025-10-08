"use client"

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { Calendar, MapPin, Users, Music2, ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

export function EventsSection() {

  return (
    <section id="evenements" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-3">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Nos Événements</h2>
          <p className="text-lg text-muted-foreground max-w-6xl mx-auto">
            Découvrez notre portfolio d'événements que nous proposons et ceux que nous organisons
          </p>
          <div className="flex items-center justify-center mt-8">
            <div className="h-1 w-12 sm:w-20 bg-gradient-to-r from-transparent to-red-600 animate-pulse"></div>
            <div className="h-3 w-3 bg-red-600 rounded-full mx-4 animate-bounce"></div>
            <div className="h-1 w-12 sm:w-20 bg-gradient-to-l from-transparent to-red-600 animate-pulse"></div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <div className="text-center mt-16">
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-primary mb-4">Nos Événements</h3>
              <p className="text-muted-foreground mb-6">
                Avez-vous manquez les évènements passés ? Vous voulez vivre un grand moment ? 
                Un seul clic 
              </p>
              {/* <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white">
                  Voir plus
                </Button> */}
              <a
                href="/persoEvent"
                className="inline-block"
              >
                <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto">
                  Voir Plus
                </Button>
              </a>
            </div>
          </div>

          <div className="text-center mt-16">
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-primary mb-4">Les évènements organisés</h3>
              <p className="text-muted-foreground mb-6">
                {/* Vous organisez un grand événement ?  */}
                Voulez-vous montrer vos talents aux mondes ? 
                Bénéficiez de notre expérience sur les plus grandes scènes Parakoise.
              </p>
              {/* <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white">
                  Voir plus
                </Button> */}
              <a
                href="/artisteEvent"
                className="inline-block"
              >
                <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto">
                  Voir Plus
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


