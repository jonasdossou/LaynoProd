
// import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
// import { Button } from "../ui/button"
// import { Calendar, MapPin, Users, Music2, Star, Trophy } from "lucide-react"
// import { useState, useEffect } from "react"

// export function ArtistingSection() {
//   const [currentPastIndex, setCurrentPastIndex] = useState(0)
//   const [currentUpcomingIndex, setCurrentUpcomingIndex] = useState(0)
//   const [pastEvents, setPastEvents] = useState([])
//   const [upcomingEvents, setUpcomingEvents] = useState([])

//   // Événements passés statiques par défaut
//   const defaultPastEvents = [
//     {
//       title: 'Tournée "Urban Vibes"',
//       artist: "MC Flow",
//       year: "2024",
//       location: "05 villes",
//       attendees: "2,000+ spectateurs",
//       description: "Organisation complète de la tournée nationale avec gestion logistique et technique professionnelle.",
//       highlights: ["Tournée nationale", "Production complète", "Gestion technique"],
//       image: "/prkrap.jpg",
//     },
//     {
//       title: "Album Release Party",
//       artist: "Luna & The Waves",
//       year: "2024",
//       location: "Place BIO-GUERA, Parakou",
//       attendees: "1,500+ spectateurs",
//       description: "Lancement d'album avec showcase exclusif et promotion médiatique intégrée.",
//       highlights: ["Showcase exclusif", "Promotion médiatique", "Lancement officiel"],
//       image: "/afroparty.jpg",
//     },
//     {
//       title: "Festival Showcase",
//       artist: "DJ Elektro",
//       year: "2024",
//       location: "Place TABERA, Parakou",
//       attendees: "3,000+ spectateurs",
//       description: "Performance principale au festival électronique avec scénographie immersive.",
//       highlights: ["Performance principale", "Scénographie LED", "Sound system premium"],
//       image: "/festshow.jpg",
//     },
//   ]

//   // Charger les événements depuis localStorage
//   useEffect(() => {
//     const loadEvents = () => {
//       const saved = localStorage.getItem('festivalpro-events')
//       if (saved) {
//         try {
//           const allEvents = JSON.parse(saved)
          
//           // Événements passés depuis le dashboard + événements par défaut
//           const dashboardPastEvents = (allEvents.artistes || []).map(event => ({
//             ...event,
//             year: new Date(event.date).getFullYear().toString(),
//             attendees: event.attendees || "Non spécifié",
//             artist: event.artist || "Artiste"
//           }))
          
//           // Combiner événements du dashboard avec événements par défaut
//           setPastEvents([...dashboardPastEvents, ...defaultPastEvents])
          
//           // Événements à venir de type "artiste"
//           const artistUpcoming = (allEvents.avenir || [])
//             .filter(event => event.type === 'artiste' && (event.status === 'upcoming' || event.status === 'ongoing'))
//             .map(event => ({
//               ...event,
//               date: new Date(event.date).toLocaleDateString('fr-FR', {
//                 day: 'numeric',
//                 month: 'long',
//                 year: 'numeric'
//               }),
//               attendees: event.attendees || "À confirmer",
//               highlights: event.highlights || [],
//               artist: event.artist || "Artiste à confirmer"
//             }))
          
//           setUpcomingEvents(artistUpcoming)
//         } catch (error) {
//           console.error('Erreur lors du chargement des événements:', error)
//           setPastEvents(defaultPastEvents)
//           setUpcomingEvents([])
//         }
//       } else {
//         setPastEvents(defaultPastEvents)
//         setUpcomingEvents([])
//       }
//     }

//     loadEvents()
//     const handleStorageChange = () => loadEvents()
//     window.addEventListener('storage', handleStorageChange)
//     const interval = setInterval(loadEvents, 2000)

//     return () => {
//       window.removeEventListener('storage', handleStorageChange)
//       clearInterval(interval)
//     }
//   }, [])

//   // Auto-slide pour les événements passés
//   useEffect(() => {
//     if (pastEvents.length > 0) {
//       const interval = setInterval(() => {
//         setCurrentPastIndex((prev) => (prev + 1) % pastEvents.length)
//       }, 4000)
//       return () => clearInterval(interval)
//     }
//   }, [pastEvents.length])

//   // Auto-slide pour les événements à venir
//   useEffect(() => {
//     if (upcomingEvents.length > 0) {
//       const interval = setInterval(() => {
//         setCurrentUpcomingIndex((prev) => (prev + 1) % upcomingEvents.length)
//       }, 4000)
//       return () => clearInterval(interval)
//     }
//   }, [upcomingEvents.length])

//   return (
//     <section id="evenements-artistes" className="py-20 bg-gray-200 text-white">
//       <div className="container mx-auto px-4">
//         {/* Section 1 : Événements passés */}
//         <div className="text-center mb-16">
//           <div className="flex items-center justify-center mb-4">
//             <Music2 className="h-8 w-8 text-red-600 mr-3 animate-pulse" />
//             <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
//               Nos Événements Artistiques Passés
//             </h2>
//           </div>
//           <p className="text-lg text-black max-w-2xl mx-auto leading-relaxed">
//             Accompagnement professionnel des artistes pour leurs projets musicaux et tournées
//           </p>
//           <div className="flex items-center justify-center mt-8">
//             <div className="h-1 w-12 sm:w-20 bg-gradient-to-r from-transparent to-red-600 animate-pulse"></div>
//             <div className="h-3 w-3 bg-red-600 rounded-full mx-4 animate-bounce"></div>
//             <div className="h-1 w-12 sm:w-20 bg-gradient-to-l from-transparent to-red-600 animate-pulse"></div>
//           </div>
//         </div>

//         {pastEvents.length > 0 && (
//           <div className="relative mb-12">
//             <div className="max-w-5xl mx-auto">
//               <div className="overflow-hidden rounded-xl shadow-2xl">
//                 <div
//                   className="flex transition-transform duration-700 ease-in-out"
//                   style={{ transform: `translateX(-${currentPastIndex * 100}%)` }}
//                 >
//                   {pastEvents.map((event, index) => (
//                     <div key={event.id || index} className="w-full flex-shrink-0 relative group">
//                       <div className="bg-gray-900 rounded-xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border border-red-600/20">
//                         <div className="absolute top-4 right-4 z-10 bg-red-600 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg animate-pulse">
//                           ÉVÉNEMENT PASSÉ
//                         </div>
//                         <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
//                           <div className="relative overflow-hidden group">
//                             <img
//                               src={event.image || "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=500&fit=crop"}
//                               alt={event.title}
//                               className="w-full h-64 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-110"
//                             />
//                             <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
//                             <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
//                               {event.year}
//                             </div>
//                             <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm font-bold">
//                               {event.artist}
//                             </div>
//                           </div>
//                           <div className="p-6 lg:p-8 flex flex-col justify-center space-y-6 relative">
//                             <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 transform rotate-45 translate-x-8 -translate-y-8 opacity-10"></div>
//                             <h3 className="text-2xl lg:text-3xl font-bold text-red-500 hover:text-red-400 transition-colors duration-300">
//                               {event.title}
//                             </h3>
//                             <div className="space-y-4">
//                               <div className="flex items-center p-3 bg-gray-800 rounded-lg hover:bg-red-900/20 transition-colors duration-300">
//                                 <div className="bg-red-600 p-2 rounded-full mr-3">
//                                   <Calendar className="h-5 w-5 text-white" />
//                                 </div>
//                                 <span className="text-gray-300 font-medium">{event.year}</span>
//                               </div>
//                               <div className="flex items-center p-3 bg-gray-800 rounded-lg hover:bg-red-900/20 transition-colors duration-300">
//                                 <div className="bg-red-600 p-2 rounded-full mr-3">
//                                   <MapPin className="h-5 w-5 text-white" />
//                                 </div>
//                                 <span className="text-gray-300 font-medium">{event.location}</span>
//                               </div>
//                               <div className="flex items-center p-3 bg-gray-800 rounded-lg hover:bg-red-900/20 transition-colors duration-300">
//                                 <div className="bg-red-600 p-2 rounded-full mr-3">
//                                   <Users className="h-5 w-5 text-white" />
//                                 </div>
//                                 <span className="text-gray-300 font-medium">{event.attendees}</span>
//                               </div>
//                             </div>
//                             <p className="text-gray-300 text-lg leading-relaxed">
//                               {event.description}
//                             </p>
//                             <div className="space-y-4">
//                               <h4 className="text-lg font-bold text-red-500 flex items-center">
//                                 <Trophy className="h-5 w-5 mr-2" />
//                                 Services inclus :
//                               </h4>
//                               <div className="flex flex-wrap gap-3">
//                                 {(event.highlights || []).map((highlight, idx) => (
//                                   <span
//                                     key={idx}
//                                     className="bg-red-600/20 text-red-400 px-4 py-2 rounded-full text-sm font-medium border border-red-600/30 hover:bg-red-600/30 hover:text-red-300 transition-all duration-300 transform hover:scale-105 cursor-default shadow-sm"
//                                   >
//                                     ⭐ {highlight}
//                                   </span>
//                                 ))}
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//               <div className="flex justify-center mt-8 space-x-3">
//                 {pastEvents.map((_, index) => (
//                   <div
//                     key={index}
//                     className={`w-4 h-4 rounded-full transition-all duration-300 cursor-pointer ${
//                       index === currentPastIndex 
//                         ? 'bg-red-600 scale-125 shadow-lg' 
//                         : 'bg-red-300 hover:bg-red-400'
//                     }`}
//                     onClick={() => setCurrentPastIndex(index)}
//                   />
//                 ))}
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Section 2 : Événements à venir */}
//         {upcomingEvents.length > 0 && (
//           <div className="mt-20">
//             <div className="text-center mb-16">
//               <div className="flex items-center justify-center mb-4">
//                 <Calendar className="h-8 w-8 text-red-600 mr-3 animate-pulse" />
//                 <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
//                   Événements Artistiques à Venir
//                 </h2>
//               </div>
//               <p className="text-lg text-black max-w-2xl mx-auto leading-relaxed">
//                 Découvrez nos prochains projets avec les artistes
//               </p>
//               <div className="flex items-center justify-center mt-8">
//                 <div className="h-1 w-12 sm:w-20 bg-gradient-to-r from-transparent to-red-600 animate-pulse"></div>
//                 <div className="h-3 w-3 bg-red-600 rounded-full mx-4 animate-bounce"></div>
//                 <div className="h-1 w-12 sm:w-20 bg-gradient-to-l from-transparent to-red-600 animate-pulse"></div>
//               </div>
//             </div>

//             <div className="relative mb-12">
//               <div className="max-w-5xl mx-auto">
//                 <div className="overflow-hidden rounded-xl shadow-2xl">
//                   <div
//                     className="flex transition-transform duration-700 ease-in-out"
//                     style={{ transform: `translateX(-${currentUpcomingIndex * 100}%)` }}
//                   >
//                     {upcomingEvents.map((event, index) => (
//                       <div key={event.id || index} className="w-full flex-shrink-0 relative group">
//                         <div className="bg-gray-900 rounded-xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border border-red-600/20">
//                           <div className="absolute top-4 right-4 z-10 bg-green-600 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg animate-pulse">
//                             À VENIR
//                           </div>
//                           <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
//                             <div className="relative overflow-hidden group">
//                               <img
//                                 src={event.image || "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=500&fit=crop"}
//                                 alt={event.title}
//                                 className="w-full h-64 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-110"
//                               />
//                               <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
//                               <div className="absolute top-4 left-4 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
//                                 {event.date}
//                               </div>
//                               <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm font-bold">
//                                 {event.artist}
//                               </div>
//                             </div>
//                             <div className="p-6 lg:p-8 flex flex-col justify-center space-y-6 relative">
//                               <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 transform rotate-45 translate-x-8 -translate-y-8 opacity-10"></div>
//                               <h3 className="text-2xl lg:text-3xl font-bold text-green-500 hover:text-green-400 transition-colors duration-300">
//                                 {event.title}
//                               </h3>
//                               <div className="space-y-4">
//                                 <div className="flex items-center p-3 bg-gray-800 rounded-lg hover:bg-green-900/20 transition-colors duration-300">
//                                   <div className="bg-green-600 p-2 rounded-full mr-3">
//                                     <Calendar className="h-5 w-5 text-white" />
//                                   </div>
//                                   <span className="text-gray-300 font-medium">{event.date}</span>
//                                 </div>
//                                 <div className="flex items-center p-3 bg-gray-800 rounded-lg hover:bg-green-900/20 transition-colors duration-300">
//                                   <div className="bg-green-600 p-2 rounded-full mr-3">
//                                     <MapPin className="h-5 w-5 text-white" />
//                                   </div>
//                                   <span className="text-gray-300 font-medium">{event.location || "Lieu à confirmer"}</span>
//                                 </div>
//                                 <div className="flex items-center p-3 bg-gray-800 rounded-lg hover:bg-green-900/20 transition-colors duration-300">
//                                   <div className="bg-green-600 p-2 rounded-full mr-3">
//                                     <Users className="h-5 w-5 text-white" />
//                                   </div>
//                                   <span className="text-gray-300 font-medium">{event.attendees}</span>
//                                 </div>
//                               </div>
//                               <p className="text-gray-300 text-lg leading-relaxed">
//                                 {event.description || "Détails à venir prochainement"}
//                               </p>
//                               {event.highlights && event.highlights.length > 0 && (
//                                 <div className="space-y-4">
//                                   <h4 className="text-lg font-bold text-green-500 flex items-center">
//                                     <Star className="h-5 w-5 mr-2" />
//                                     Services inclus :
//                                   </h4>
//                                   <div className="flex flex-wrap gap-3">
//                                     {event.highlights.map((highlight, idx) => (
//                                       <span
//                                         key={idx}
//                                         className="bg-green-600/20 text-green-400 px-4 py-2 rounded-full text-sm font-medium border border-green-600/30 hover:bg-green-600/30 hover:text-green-300 transition-all duration-300 transform hover:scale-105 cursor-default shadow-sm"
//                                       >
//                                         ✨ {highlight}
//                                       </span>
//                                     ))}
//                                   </div>
//                                 </div>
//                               )}
//                               <div className="pt-4">
//                                 <a href="https://wa.me/22969903214" className="inline-block w-full">
//                                   <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full">
//                                     🎤 Collaborer avec nous
//                                   </Button>
//                                 </a>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//                 <div className="flex justify-center mt-8 space-x-3">
//                   {upcomingEvents.map((_, index) => (
//                     <div
//                       key={index}
//                       className={`w-4 h-4 rounded-full transition-all duration-300 cursor-pointer ${
//                         index === currentUpcomingIndex 
//                           ? 'bg-green-600 scale-125 shadow-lg' 
//                           : 'bg-green-300 hover:bg-green-400'
//                       }`}
//                       onClick={() => setCurrentUpcomingIndex(index)}
//                     />
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {upcomingEvents.length === 0 && (
//           <div className="text-center mt-20">
//             <div className="bg-gray-900/50 border-2 border-red-600/30 rounded-xl p-8 max-w-2xl mx-auto backdrop-blur-sm">
//               <Music2 className="h-16 w-16 text-red-600 mx-auto mb-4 animate-pulse" />
//               <h3 className="text-2xl font-bold text-red-500 mb-3">
//                 Nouveaux projets artistiques bientôt disponibles
//               </h3>
//               <p className="text-gray-400 text-lg">
//                 Nos prochains événements avec les artistes seront annoncés très prochainement. Restez connectés !
//               </p>
//             </div>
//           </div>
//         )}
//       </div>
//     </section>
//   )
// }





import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Calendar, MapPin, Users, Music2, Star, Trophy } from "lucide-react";
import { useState, useEffect } from "react";
import { db } from "../firebase/config";
import { collection, onSnapshot } from "firebase/firestore";

export function ArtistingSection() {
  const [currentPastIndex, setCurrentPastIndex] = useState(0);
  const [currentUpcomingIndex, setCurrentUpcomingIndex] = useState(0);
  const [pastEvents, setPastEvents] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);

  // Événements passés statiques par défaut avec champ date
  const defaultPastEvents = [
    {
      title: 'Tournée "Urban Vibes"',
      artist: "MC Flow",
      year: "2024",
      date: "2024-06-30",
      location: "05 villes",
      attendees: "2,000+ spectateurs",
      description: "Organisation complète de la tournée nationale avec gestion logistique et technique professionnelle.",
      highlights: ["Tournée nationale", "Production complète", "Gestion technique"],
      image: "/prkrap.jpg",
    },
    {
      title: "Album Release Party",
      artist: "Luna & The Waves",
      year: "2024",
      date: "2024-03-15",
      location: "Place BIO-GUERA, Parakou",
      attendees: "1,500+ spectateurs",
      description: "Lancement d'album avec showcase exclusif et promotion médiatique intégrée.",
      highlights: ["Showcase exclusif", "Promotion médiatique", "Lancement officiel"],
      image: "/afroparty.jpg",
    },
    {
      title: "Festival Showcase",
      artist: "DJ Elektro",
      year: "2024",
      date: "2024-09-01",
      location: "Place TABERA, Parakou",
      attendees: "3,000+ spectateurs",
      description: "Performance principale au festival électronique avec scénographie immersive.",
      highlights: ["Performance principale", "Scénographie LED", "Sound system premium"],
      image: "/festshow.jpg",
    },
  ];

  // Charger les événements depuis Firestore
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'events'), (snapshot) => {
      try {
        const allEvents = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        console.log('Événements Firestore (Artistes):', allEvents);

        // Événements passés depuis Firestore + événements par défaut
        const dashboardPastEvents = allEvents
          .filter(event => event.type === 'artiste' && event.status === 'completed')
          .map(event => ({
            ...event,
            year: new Date(event.date).getFullYear().toString(),
            attendees: event.attendees || "Non spécifié",
            description: event.description || "Description à venir",
            highlights: event.highlights || [],
            artist: event.artist || "Artiste à confirmer"
          }));

        // Trier les événements passés par date décroissante
        const sortedPastEvents = [...dashboardPastEvents, ...defaultPastEvents]
          .sort((a, b) => new Date(b.date) - new Date(a.date));

        console.log('Événements passés combinés (Artistes):', sortedPastEvents);
        setPastEvents(sortedPastEvents);

        // Événements à venir de type "artiste"
        const artistUpcoming = allEvents
          .filter(event => event.type === 'artiste' && (event.status === 'upcoming' || event.status === 'ongoing'))
          .map(event => ({
            ...event,
            date: new Date(event.date).toLocaleDateString('fr-FR', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            }),
            attendees: event.attendees || "À confirmer",
            description: event.description || "Détails à venir prochainement",
            highlights: event.highlights || [],
            artist: event.artist || "Artiste à confirmer"
          }))
          .sort((a, b) => new Date(a.date) - new Date(b.date));

        console.log('Événements à venir (Artistes):', artistUpcoming);
        setUpcomingEvents(artistUpcoming);
      } catch (error) {
        console.error('Erreur lors du chargement des événements:', error);
        setPastEvents(defaultPastEvents);
        setUpcomingEvents([]);
      }
    });

    return () => unsubscribe();
  }, []);

  // Auto-slide pour les événements passés
  useEffect(() => {
    if (pastEvents.length > 0) {
      const interval = setInterval(() => {
        setCurrentPastIndex((prev) => (prev + 1) % pastEvents.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [pastEvents.length]);

  // Auto-slide pour les événements à venir
  useEffect(() => {
    if (upcomingEvents.length > 0) {
      const interval = setInterval(() => {
        setCurrentUpcomingIndex((prev) => (prev + 1) % upcomingEvents.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [upcomingEvents.length]);

  return (
    <section id="evenements-artistes" className="py-20 bg-gray-200 text-white">
      <div className="container mx-auto px-4">
        {/* Section 1 : Événements passés */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Music2 className="h-8 w-8 text-red-600 mr-3 animate-pulse" />
            <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
              Nos Événements Artistiques Passés
            </h2>
          </div>
          <p className="text-lg text-black max-w-2xl mx-auto leading-relaxed">
            Accompagnement professionnel des artistes pour leurs projets musicaux et tournées
          </p>
          <div className="flex items-center justify-center mt-8">
            <div className="h-1 w-12 sm:w-20 bg-gradient-to-r from-transparent to-red-600 animate-pulse"></div>
            <div className="h-3 w-3 bg-red-600 rounded-full mx-4 animate-bounce"></div>
            <div className="h-1 w-12 sm:w-20 bg-gradient-to-l from-transparent to-red-600 animate-pulse"></div>
          </div>
        </div>

        {pastEvents.length > 0 && (
          <div className="relative mb-12">
            <div className="max-w-5xl mx-auto">
              <div className="overflow-hidden rounded-xl shadow-2xl">
                <div
                  className="flex transition-transform duration-700 ease-in-out"
                  style={{ transform: `translateX(-${currentPastIndex * 100}%)` }}
                >
                  {pastEvents.map((event, index) => (
                    <div key={event.id || index} className="w-full flex-shrink-0 relative group">
                      <div className="bg-gray-900 rounded-xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border border-red-600/20 w-full">
                        <div className="absolute top-4 right-4 z-10 bg-red-600 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg animate-pulse">
                          ÉVÉNEMENT PASSÉ
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                          <div className="relative overflow-hidden group">
                            <img
                              src={event.image || "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=500&fit=crop"}
                              alt={event.title}
                              className="w-full h-64 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
                            <div className="absolute top-4 left-4 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                              {event.year}
                            </div>
                            <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm font-bold">
                              {event.artist}
                            </div>
                          </div>
                          <div className="p-6 lg:p-8 flex flex-col justify-center space-y-6 relative">
                            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 transform rotate-45 translate-x-8 -translate-y-8 opacity-10"></div>
                            <h3 className="text-2xl lg:text-3xl font-bold text-red-500 hover:text-red-400 transition-colors duration-300">
                              {event.title}
                            </h3>
                            <div className="space-y-4">
                              <div className="flex items-center p-3 bg-gray-800 rounded-lg hover:bg-red-900/20 transition-colors duration-300">
                                <div className="bg-red-600 p-2 rounded-full mr-3">
                                  <Calendar className="h-5 w-5 text-white" />
                                </div>
                                <span className="text-gray-300 font-medium">{event.year}</span>
                              </div>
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
                                <span className="text-gray-300 font-medium">{event.attendees}</span>
                              </div>
                            </div>
                            <p className="text-gray-300 text-lg leading-relaxed">
                              {event.description}
                            </p>
                            <div className="space-y-4">
                              <h4 className="text-lg font-bold text-red-500 flex items-center">
                                <Trophy className="h-5 w-5 mr-2" />
                                Services inclus :
                              </h4>
                              <div className="flex flex-wrap gap-3">
                                {(event.highlights || []).map((highlight, idx) => (
                                  <span
                                    key={idx}
                                    className="bg-red-600/20 text-red-400 px-4 py-2 rounded-full text-sm font-medium border border-red-600/30 hover:bg-red-600/30 hover:text-red-300 transition-all duration-300 transform hover:scale-105 cursor-default shadow-sm"
                                  >
                                    ⭐ {highlight}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-center mt-8 space-x-3">
                {pastEvents.map((_, index) => (
                  <div
                    key={index}
                    className={`w-4 h-4 rounded-full transition-all duration-300 cursor-pointer ${
                      index === currentPastIndex 
                        ? 'bg-red-600 scale-125 shadow-lg' 
                        : 'bg-red-300 hover:bg-red-400'
                    }`}
                    onClick={() => setCurrentPastIndex(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Section 2 : Événements à venir */}
        {upcomingEvents.length > 0 && (
          <div className="mt-20">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center mb-4">
                <Calendar className="h-8 w-8 text-red-600 mr-3 animate-pulse" />
                <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
                  Événements Artistiques à Venir
                </h2>
              </div>
              <p className="text-lg text-black max-w-2xl mx-auto leading-relaxed">
                Découvrez nos prochains projets avec les artistes
              </p>
              <div className="flex items-center justify-center mt-8">
                <div className="h-1 w-12 sm:w-20 bg-gradient-to-r from-transparent to-red-600 animate-pulse"></div>
                <div className="h-3 w-3 bg-red-600 rounded-full mx-4 animate-bounce"></div>
                <div className="h-1 w-12 sm:w-20 bg-gradient-to-l from-transparent to-red-600 animate-pulse"></div>
              </div>
            </div>

            <div className="relative mb-12">
              <div className="max-w-5xl mx-auto">
                <div className="overflow-hidden rounded-xl shadow-2xl">
                  <div
                    className="flex transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(-${currentUpcomingIndex * 100}%)` }}
                  >
                    {upcomingEvents.map((event, index) => (
                      <div key={event.id || index} className="w-full flex-shrink-0 relative group">
                        <div className="bg-gray-900 rounded-xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 border border-red-600/20 w-full">
                          <div className="absolute top-4 right-4 z-10 bg-green-600 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg animate-pulse">
                            À VENIR
                          </div>
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                            <div className="relative overflow-hidden group">
                              <img
                                src={event.image || "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=500&fit=crop"}
                                alt={event.title}
                                className="w-full h-64 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-110"
                              />
                              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent"></div>
                              <div className="absolute top-4 left-4 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                                {event.date}
                              </div>
                              <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm font-bold">
                                {event.artist}
                              </div>
                            </div>
                            <div className="p-6 lg:p-8 flex flex-col justify-center space-y-6 relative">
                              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 transform rotate-45 translate-x-8 -translate-y-8 opacity-10"></div>
                              <h3 className="text-2xl lg:text-3xl font-bold text-green-500 hover:text-green-400 transition-colors duration-300">
                                {event.title}
                              </h3>
                              <div className="space-y-4">
                                <div className="flex items-center p-3 bg-gray-800 rounded-lg hover:bg-green-900/20 transition-colors duration-300">
                                  <div className="bg-green-600 p-2 rounded-full mr-3">
                                    <Calendar className="h-5 w-5 text-white" />
                                  </div>
                                  <span className="text-gray-300 font-medium">{event.date}</span>
                                </div>
                                <div className="flex items-center p-3 bg-gray-800 rounded-lg hover:bg-green-900/20 transition-colors duration-300">
                                  <div className="bg-green-600 p-2 rounded-full mr-3">
                                    <MapPin className="h-5 w-5 text-white" />
                                  </div>
                                  <span className="text-gray-300 font-medium">{event.location || "Lieu à confirmer"}</span>
                                </div>
                                <div className="flex items-center p-3 bg-gray-800 rounded-lg hover:bg-green-900/20 transition-colors duration-300">
                                  <div className="bg-green-600 p-2 rounded-full mr-3">
                                    <Users className="h-5 w-5 text-white" />
                                  </div>
                                  <span className="text-gray-300 font-medium">{event.attendees}</span>
                                </div>
                              </div>
                              <p className="text-gray-300 text-lg leading-relaxed">
                                {event.description}
                              </p>
                              {event.highlights && event.highlights.length > 0 && (
                                <div className="space-y-4">
                                  <h4 className="text-lg font-bold text-green-500 flex items-center">
                                    <Star className="h-5 w-5 mr-2" />
                                    Services inclus :
                                  </h4>
                                  <div className="flex flex-wrap gap-3">
                                    {event.highlights.map((highlight, idx) => (
                                      <span
                                        key={idx}
                                        className="bg-green-600/20 text-green-400 px-4 py-2 rounded-full text-sm font-medium border border-green-600/30 hover:bg-green-600/30 hover:text-green-300 transition-all duration-300 transform hover:scale-105 cursor-default shadow-sm"
                                      >
                                        ✨ {highlight}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                              <div className="pt-4">
                                <a href="https://wa.me/22969903214" className="inline-block w-full">
                                  <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full">
                                    🎤 Collaborer avec nous
                                  </Button>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-center mt-8 space-x-3">
                  {upcomingEvents.map((_, index) => (
                    <div
                      key={index}
                      className={`w-4 h-4 rounded-full transition-all duration-300 cursor-pointer ${
                        index === currentUpcomingIndex 
                          ? 'bg-green-600 scale-125 shadow-lg' 
                          : 'bg-green-300 hover:bg-green-400'
                      }`}
                      onClick={() => setCurrentUpcomingIndex(index)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {upcomingEvents.length === 0 && (
          <div className="text-center mt-20">
            <div className="bg-gray-900/50 border-2 border-red-600/30 rounded-xl p-8 max-w-2xl mx-auto backdrop-blur-sm">
              <Music2 className="h-16 w-16 text-red-600 mx-auto mb-4 animate-pulse" />
              <h3 className="text-2xl font-bold text-red-500 mb-3">
                Nouveaux projets artistiques bientôt disponibles
              </h3>
              <p className="text-gray-400 text-lg">
                Nos prochains événements avec les artistes seront annoncés très prochainement. Restez connectés !
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}