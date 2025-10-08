"use client"

import { Card, CardContent } from "../ui/card"
import { Button } from "../ui/button"
import { Award, Target, Heart, Zap, ChevronDown, ChevronUp, Music, Star, Crown, Trophy } from "lucide-react"
import { useState } from "react"
import React from "react"

export function AboutSection() {
  const [openEvent, setOpenEvent] = useState(null)

  const toggleEvent = (eventId) => {
    setOpenEvent(openEvent === eventId ? null : eventId)
  }

  const events = [
    {
      id: 1,
      icon: Music,
      title: "Quand Parakou Rap",
      description: "Le festival qui a révolutionné la scène hip-hop locale. Chaque année, des centaines de jeunes talents se retrouvent sur notre scène pour vivre leur premier grand moment de gloire. C'est ici que les légendes de demain écrivent leurs premières pages d'histoire.",
      color: "border-red-600"
    },
    {
      id: 2,
      icon: Crown,
      title: "Fem'Art",
      description: "L'événement qui célèbre la puissance créative féminine. Nous offrons aux femmes artistes une plateforme exclusive où leur talent peut s'épanouir sans limites. Chaque édition révèle des perles rares qui marquent ensuite le paysage culturel.",
      color: "border-purple-600"
    },
    {
      id: 3,
      icon: Star,
      title: "Parakou c'est le Futur",
      description: "Notre initiative phare qui place la jeunesse au cœur du développement culturel. Nous créons des opportunités concrètes pour que chaque jeune puisse contribuer activement à l'essor artistique de sa région. C'est plus qu'un événement, c'est un mouvement.",
      color: "border-blue-600"
    },
    {
      id: 4,
      icon: Trophy,
      title: "La Nuit des Étoiles",
      description: "La cérémonie la plus prestigieuse qui honore ceux qui ont fait briller le nom de Parakou. Nous récompensons l'excellence et inspirons la prochaine génération à viser toujours plus haut. Votre nom pourrait être le prochain sur cette liste d'honneur.",
      color: "border-yellow-600"
    }
  ]

  return (
    <section id="parcours" className="py-20 bg-gray-200">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">À Propos</h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Et si votre talent était le prochain à faire vibrer des milliers de personnes ?
          </p>

          {/* Trait stylé */}
          <div className="flex items-center justify-center mt-8">
            <div className="h-1 w-12 sm:w-20 bg-gradient-to-r from-transparent to-red-600 animate-pulse"></div>
            <div className="h-3 w-3 bg-red-600 rounded-full mx-4 animate-bounce"></div>
            <div className="h-1 w-12 sm:w-20 bg-gradient-to-l from-transparent to-red-600 animate-pulse"></div>
          </div>
        </div>

        {/* Contenu principal */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Texte principal */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 mt-10 shadow-lg">
              <h3 className="text-2xl font-bold text-red-600 mb-10">
                Révélateur de Talents | Production Musicale | Événementiel Culturel
              </h3>
              <p className="text-gray-700 leading-relaxed mb-15">
                Chez <strong className="text-red-600">Layno Prod</strong>, nous croyons fermement que chaque jeune porte en lui une étincelle unique. Notre mission ? Transformer cette étincelle en flamme qui illumine toute une communauté. Depuis des années, nous sommes les architectes de rêves musicaux et les bâtisseurs de carrières artistiques qui marquent leur époque.
              </p>

              <h4 className="text-xl font-bold text-red-600 mb-3">Notre Vision : Faire Briller Votre Étoile</h4>
              <p className="text-gray-700 leading-relaxed">
                Nous ne sommes pas juste une entreprise de production. Nous sommes vos partenaires dans l'aventure artistique la plus importante de votre vie. Notre équipe d'experts en beat making, arrangement musical et communication événementielle travaille jour et nuit pour donner vie à vos projets les plus ambitieux.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="/layno.jpg"
              alt="Notre équipe"
              className="rounded-xl shadow-2xl w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-xl"></div>
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <h3 className="text-2xl font-bold mb-2">Layno Prod</h3>
              <p className="text-lg">Votre partenaire pour l'excellence artistique</p>
            </div>
          </div>
        </div>

        {/* Section Événements avec Accordéons */}
        <div className="max-w-4xl mx-auto mb-20">
          <h3 className="text-3xl font-bold text-center text-red-600 mb-8">
            Des Événements Qui Ont Changé des Vies
          </h3>

          <div className="space-y-4">
            {events.map((event) => {
              const Icon = event.icon
              const isOpen = openEvent === event.id

              return (
                <div
                  key={event.id}
                  className={`bg-white rounded-lg shadow-lg border-l-4 ${event.color} overflow-hidden transition-all duration-300 hover:shadow-xl`}
                >
                  <button
                    onClick={() => toggleEvent(event.id)}
                    className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-full bg-gradient-to-br from-red-500 to-red-600`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="text-xl font-bold text-white">{event.title}</h4>
                    </div>
                    <div className="flex-shrink-0">
                      {isOpen ? (
                        <ChevronUp className="h-6 w-6 text-red-600" />
                      ) : (
                        <ChevronDown className="h-6 w-6 text-gray-400" />
                      )}
                    </div>
                  </button>

                  {/* Contenu déroulant */}
                  <div
                    className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      } overflow-hidden`}
                  >
                    <div className="px-6 pb-6 pt-2">
                      <p className="text-gray-700 leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <h4 className="text-xl font-bold text-red-600 mb-3">Pourquoi Nous Choisir ?</h4>
            <p className="text-gray-700 leading-relaxed">
              Notre approche est simple mais efficace. Nous ne nous contentons pas de produire de la musique, nous créons des expériences qui transforment des amateurs passionnés en artistes reconnus. Chaque projet que nous touchons bénéficie de notre expertise technique et de notre réseau professionnel étendu.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <h4 className="text-xl font-bold text-red-600 mb-3">Votre Succès Commence Ici</h4>
            <p className="text-gray-700 leading-relaxed mb-6">
              Que vous soyez un artiste émergent, un musicien expérimenté ou un organisateur d'événements, Layno Prod est votre tremplin vers l'excellence. Nous transformons vos idées en réalité et vos rêves en succès tangibles. Rejoignez la famille des talents qui ont choisi l'excellence.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-xl p-8 lg:p-12 max-w-4xl mx-auto shadow-2xl">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Prêt à écrire votre propre légende ?
            </h3>
            <p className="text-red-100 text-lg mb-8">
              Contactez-nous dès aujourd'hui et commencez votre aventure avec LaynoProd
            </p>
            {/* <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 text-lg font-bold rounded-lg transition-all duration-300 transform hover:scale-105">
              Contactez-nous maintenant
            </Button> */}
            <a
              href="https://wa.me/22969903214"
              className="inline-block"
            >
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto">
                Contactez-nous maintenant
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}




// "use client"

// import { Card, CardContent } from "../ui/card"
// import { Button } from "../ui/button"
// import { Award, Target, Heart, Zap, ChevronDown, ChevronUp, Music, Star, Crown, Trophy } from "lucide-react"
// import { useState } from "react"
// import React from "react"

// export function AboutSection() {
//   const [openEvent, setOpenEvent] = useState(null)
//   const [showFullContent, setShowFullContent] = useState(false)

//   const toggleEvent = (eventId) => {
//     setOpenEvent(openEvent === eventId ? null : eventId)
//   }

//   const events = [
//     {
//       id: 1,
//       icon: Music,
//       title: "Quand Parakou Rap",
//       description: "Le festival qui a révolutionné la scène hip-hop locale. Chaque année, des centaines de jeunes talents se retrouvent sur notre scène pour vivre leur premier grand moment de gloire. C'est ici que les légendes de demain écrivent leurs premières pages d'histoire.",
//       color: "border-red-600"
//     },
//     {
//       id: 2,
//       icon: Crown,
//       title: "Fem'Art",
//       description: "L'événement qui célèbre la puissance créative féminine. Nous offrons aux femmes artistes une plateforme exclusive où leur talent peut s'épanouir sans limites. Chaque édition révèle des perles rares qui marquent ensuite le paysage culturel.",
//       color: "border-purple-600"
//     },
//     {
//       id: 3,
//       icon: Star,
//       title: "Parakou c'est le Futur",
//       description: "Notre initiative phare qui place la jeunesse au cœur du développement culturel. Nous créons des opportunités concrètes pour que chaque jeune puisse contribuer activement à l'essor artistique de sa région. C'est plus qu'un événement, c'est un mouvement.",
//       color: "border-blue-600"
//     },
//     {
//       id: 4,
//       icon: Trophy,
//       title: "La Nuit des Étoiles",
//       description: "La cérémonie la plus prestigieuse qui honore ceux qui ont fait briller le nom de Parakou. Nous récompensons l'excellence et inspirons la prochaine génération à viser toujours plus haut. Votre nom pourrait être le prochain sur cette liste d'honneur.",
//       color: "border-yellow-600"
//     }
//   ]

//   return (
//     <section id="parcours" className="py-20 bg-gray-200">
//       <div className="container mx-auto px-4">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">À Propos</h2>
//           <p className="text-lg text-gray-700 max-w-2xl mx-auto">
//             Et si votre talent était le prochain à faire vibrer des milliers de personnes ?
//           </p>

//           {/* Trait stylé */}
//           <div className="flex items-center justify-center mt-8">
//             <div className="h-1 w-12 sm:w-20 bg-gradient-to-r from-transparent to-red-600 animate-pulse"></div>
//             <div className="h-3 w-3 bg-red-600 rounded-full mx-4 animate-bounce"></div>
//             <div className="h-1 w-12 sm:w-20 bg-gradient-to-l from-transparent to-red-600 animate-pulse"></div>
//           </div>
//         </div>

//         {/* Contenu principal */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
//           {/* Texte principal */}
//           <div className="space-y-6">
//             <div className="bg-white rounded-xl p-6 mt-10 shadow-lg">
//               <h3 className="text-2xl font-bold text-red-600 mb-10">
//                 Révélateur de Talents | Production Musicale | Événementiel Culturel
//               </h3>
//               <p className="text-gray-700 leading-relaxed mb-15">
//                 Chez <strong className="text-red-600">Layno Prod</strong>, nous croyons fermement que chaque jeune porte en lui une étincelle unique. Notre mission ? Transformer cette étincelle en flamme qui illumine toute une communauté. Depuis des années, nous sommes les architectes de rêves musicaux et les bâtisseurs de carrières artistiques qui marquent leur époque.
//               </p>
//             </div>
//           </div>

//           {/* Image */}
//           <div className="relative">
//             <img
//               src="/layno.jpg"
//               alt="Notre équipe"
//               className="rounded-xl shadow-2xl w-full h-auto object-cover"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-xl"></div>
//             <div className="absolute bottom-6 left-6 right-6 text-white">
//               <h3 className="text-2xl font-bold mb-2">Layno Prod</h3>
//               <p className="text-lg">Votre partenaire pour l'excellence artistique</p>
//             </div>
//           </div>
//         </div>

//         {/* Bouton "En savoir plus" pour le contenu complet */}
//         {!showFullContent && (
//           <div className="text-center mb-16">
//             <button
//               onClick={() => setShowFullContent(true)}
//               className="text-red-600 hover:text-red-700 font-semibold text-lg flex items-center justify-center mx-auto gap-2 transition-all duration-300 hover:gap-3"
//             >
//               En savoir plus sur notre vision
//               <ChevronDown className="h-5 w-5" />
//             </button>
//           </div>
//         )}

//         {/* Contenu déroulant */}
//         {showFullContent && (
//           <div className="animate-fade-in mb-16">
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
//               <div className="space-y-6">
//                 <div className="bg-white rounded-xl p-6 shadow-lg">
//                   <h4 className="text-xl font-bold text-red-600 mb-3">Notre Vision : Faire Briller Votre Étoile</h4>
//                   <p className="text-gray-700 leading-relaxed">
//                     Nous ne sommes pas juste une entreprise de production. Nous sommes vos partenaires dans l'aventure artistique la plus importante de votre vie. Notre équipe d'experts en beat making, arrangement musical et communication événementielle travaille jour et nuit pour donner vie à vos projets les plus ambitieux.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Section Événements avec Accordéons */}
//             <div className="max-w-4xl mx-auto mb-20">
//               <h3 className="text-3xl font-bold text-center text-red-600 mb-8">
//                 Des Événements Qui Ont Changé des Vies
//               </h3>

//               <div className="space-y-4">
//                 {events.map((event) => {
//                   const Icon = event.icon
//                   const isOpen = openEvent === event.id
//                   const shortDescription = event.description.split('. ').slice(0, 2).join('. ') + '.'

//                   return (
//                     <div
//                       key={event.id}
//                       className={`bg-white rounded-lg shadow-lg border-l-4 ${event.color} overflow-hidden transition-all duration-300 hover:shadow-xl`}
//                     >
//                       <div className="p-6">
//                         <div className="flex items-center space-x-4 mb-4">
//                           <div className={`p-3 rounded-full bg-gradient-to-br from-red-500 to-red-600`}>
//                             <Icon className="h-6 w-6 text-white" />
//                           </div>
//                           <h4 className="text-xl font-bold text-gray-800">{event.title}</h4>
//                         </div>

//                         {/* Description courte ou complète */}
//                         <p className="text-gray-700 leading-relaxed mb-3">
//                           {isOpen ? event.description : shortDescription}
//                         </p>

//                         {/* Bouton En savoir plus */}
//                         <button
//                           onClick={() => toggleEvent(event.id)}
//                           className="text-red-600 hover:text-red-700 font-semibold text-sm flex items-center gap-2 transition-all duration-300 hover:gap-3"
//                         >
//                           {isOpen ? (
//                             <>
//                               Voir moins
//                               <ChevronUp className="h-4 w-4" />
//                             </>
//                           ) : (
//                             <>
//                               En savoir plus
//                               <ChevronDown className="h-4 w-4" />
//                             </>
//                           )}
//                         </button>
//                       </div>
//                     </div>
//                   )
//                 })}
//               </div>
//             </div>

//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
//               <div className="bg-white rounded-xl p-6 shadow-lg text-center">
//                 <h4 className="text-xl font-bold text-red-600 mb-3">Pourquoi Nous Choisir ?</h4>
//                 <p className="text-gray-700 leading-relaxed">
//                   Notre approche est simple mais efficace. Nous ne nous contentons pas de produire de la musique, nous créons des expériences qui transforment des amateurs passionnés en artistes reconnus. Chaque projet que nous touchons bénéficie de notre expertise technique et de notre réseau professionnel étendu.
//                 </p>
//               </div>

//               <div className="bg-white rounded-xl p-6 shadow-lg text-center">
//                 <h4 className="text-xl font-bold text-red-600 mb-3">Votre Succès Commence Ici</h4>
//                 <p className="text-gray-700 leading-relaxed mb-6">
//                   Que vous soyez un artiste émergent, un musicien expérimenté ou un organisateur d'événements, Layno Prod est votre tremplin vers l'excellence. Nous transformons vos idées en réalité et vos rêves en succès tangibles. Rejoignez la famille des talents qui ont choisi l'excellence.
//                 </p>
//               </div>
//             </div>

//             {/* Bouton pour réduire */}
//             <div className="text-center mb-16">
//               <button
//                 onClick={() => setShowFullContent(false)}
//                 className="text-red-600 hover:text-red-700 font-semibold text-lg flex items-center justify-center mx-auto gap-2 transition-all duration-300 hover:gap-3"
//               >
//                 Voir moins
//                 <ChevronUp className="h-5 w-5" />
//               </button>
//             </div>
//           </div>
//         )}

//         {/* Call to Action */}
//         <div className="text-center mt-16">
//           <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-xl p-8 lg:p-12 max-w-4xl mx-auto shadow-2xl">
//             <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
//               Prêt à écrire votre propre légende ?
//             </h3>
//             <p className="text-red-100 text-lg mb-8">
//               Contactez-nous dès aujourd'hui et commencez votre aventure avec LaynoProd
//             </p>
//             <a
//               href="https://wa.me/22969903214"
//               className="inline-block"
//             >
//               <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 text-lg font-bold rounded-lg transition-all duration-300 transform hover:scale-105">
//                 Contactez-nous maintenant
//               </Button>
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }