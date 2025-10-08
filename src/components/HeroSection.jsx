import { Button } from "../ui/button"
import { Play, Calendar } from "lucide-react"

export function HeroSection() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/accueilphoto.jpg" alt="Concert stage" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto slide-up">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance">
            Créateurs d'Événements
            <span className="block text-white">Musicaux Inoubliables</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto text-pretty">
            De l'organisation d'événements personnels aux plus grands festivals, nous donnons vie à vos projets musicaux avec passion et expertise.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            {/* <Button size="lg"  className="bg-red hover:bg-primary hover:text-yellow text-white px-8 py-4 text-lg">
              <Calendar className="mr-2 h-5 w-5" />
              Voir nos événements
            </Button> */}
            <a
                href="/persoEvent"
                className="inline-block"
              >
                <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto">
                  <Play className="mr-2 h-5 w-5" />
                  Voir nos événements
                </Button>
              </a>

            <a
                href="/artisteEvent"
                className="inline-block"
              >
                <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto">
                  <Play className="mr-2 h-5 w-5" />
                  Voir nos collaborations
                </Button>
              </a>
            {/* <Button
              size="lg"
              variant="outline"
              className="border-primary text-white hover:bg-primary px-8 py-4 text-lg bg-transparent bg-red">
              <Play className="mr-2 h-5 w-5" />
              Découvrir notre travail
            </Button> */}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">50+</div>
              <div className="text-gray-300">Événements organisés</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">20+</div>
              <div className="text-gray-300">Artistes accompagnés</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">05+</div>
              <div className="text-gray-300">Années d'expérience</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 pulse-music"></div>
        </div>
      </div> */}
    </section>
  )
}
