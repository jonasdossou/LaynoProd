// import React, { useState, useEffect, useRef } from 'react';
// import { Plus, Edit, Trash2, Calendar, MapPin, Users, Music2, Star, Save, X } from 'lucide-react';

// const AdminDashboard = () => {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [password, setPassword] = useState('');
//   const [activeTab, setActiveTab] = useState('avenir');
//   const [showModal, setShowModal] = useState(false);
//   const [eventType, setEventType] = useState(null);
//   const [editingEvent, setEditingEvent] = useState(null);
//   const [events, setEvents] = useState({
//     personnels: [],
//     artistes: [],
//     avenir: []
//   });
//   const isInitialMount = useRef(true);

//   const [formData, setFormData] = useState({
//     title: '',
//     artist: '',
//     date: '',
//     location: '',
//     attendees: '',
//     description: '',
//     highlights: [''],
//     image: '',
//     status: 'upcoming',
//     type: 'personnel',
//     createdAt: null
//   });

//   // Charger les événements depuis localStorage au démarrage UNIQUEMENT
//   useEffect(() => {
//     const savedEvents = localStorage.getItem('festivalpro-events');
//     if (savedEvents) {
//       try {
//         const parsed = JSON.parse(savedEvents);
//         setEvents({
//           personnels: parsed.personnels || [],
//           artistes: parsed.artistes || [],
//           avenir: parsed.avenir || []
//         });
//       } catch (error) {
//         console.error('Erreur lors du chargement des événements:', error);
//       }
//     }
//   }, []); // Une seule fois au montage

//   // Sauvegarder dans localStorage UNIQUEMENT après le premier montage
//   useEffect(() => {
//     if (isInitialMount.current) {
//       isInitialMount.current = false;
//       return; // Ne pas sauvegarder au premier montage
//     }
    
//     localStorage.setItem('festivalpro-events', JSON.stringify(events));
//     window.dispatchEvent(new Event('storage'));
//   }, [events]);

//   // Gestion automatique des statuts - vérification toutes les 30 secondes
//   useEffect(() => {
//     const checkAndUpdateEvents = () => {
//       const now = new Date();
//       const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
//       const threeMonthsAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
      
//       setEvents(prevEvents => {
//         let hasChanges = false;
//         let updatedEvents = { 
//           personnels: [...prevEvents.personnels],
//           artistes: [...prevEvents.artistes],
//           avenir: [...prevEvents.avenir]
//         };

//         // Vérifier les événements à venir
//         const newAvenir = [];
//         const toMove = [];

//         updatedEvents.avenir.forEach(event => {
//           const eventDate = new Date(event.date);
          
//           // Si la date est passée et status n'est pas completed
//           if (eventDate < now && event.status !== 'completed') {
//             toMove.push({ ...event, status: 'completed' });
//             hasChanges = true;
//           }
//           // Si moins de 7 jours avant et status est upcoming
//           else if (eventDate <= sevenDaysFromNow && eventDate >= now && event.status === 'upcoming') {
//             newAvenir.push({ ...event, status: 'ongoing' });
//             hasChanges = true;
//           }
//           else {
//             newAvenir.push(event);
//           }
//         });

//         // Déplacer les événements terminés
//         if (toMove.length > 0) {
//           toMove.forEach(event => {
//             if (event.type === 'personnel') {
//               updatedEvents.personnels.push(event);
//             } else if (event.type === 'artiste') {
//               updatedEvents.artistes.push(event);
//             }
//           });
//           updatedEvents.avenir = newAvenir;
//         } else {
//           updatedEvents.avenir = newAvenir;
//         }

//         // Nettoyer les événements de plus de 3 mois
//         const oldPersonnelsLength = updatedEvents.personnels.length;
//         const oldArtistesLength = updatedEvents.artistes.length;

//         updatedEvents.personnels = updatedEvents.personnels.filter(event => {
//           const eventDate = new Date(event.date);
//           return eventDate >= threeMonthsAgo;
//         });

//         updatedEvents.artistes = updatedEvents.artistes.filter(event => {
//           const eventDate = new Date(event.date);
//           return eventDate >= threeMonthsAgo;
//         });

//         if (updatedEvents.personnels.length !== oldPersonnelsLength || 
//             updatedEvents.artistes.length !== oldArtistesLength) {
//           hasChanges = true;
//         }

//         return hasChanges ? updatedEvents : prevEvents;
//       });
//     };

//     const interval = setInterval(checkAndUpdateEvents, 30000);
    
//     // Première vérification après 5 secondes (pas immédiatement)
//     const timeout = setTimeout(checkAndUpdateEvents, 5000);

//     return () => {
//       clearInterval(interval);
//       clearTimeout(timeout);
//     };
//   }, []);

//   const handleLogin = (e) => {
//     e.preventDefault();
//     if (password === 'admin123') {
//       setIsAuthenticated(true);
//     } else {
//       alert('Mot de passe incorrect');
//     }
//   };

//   const resetForm = () => {
//     setFormData({
//       title: '',
//       artist: '',
//       date: '',
//       location: '',
//       attendees: '',
//       description: '',
//       highlights: [''],
//       image: '',
//       status: 'upcoming',
//       type: 'personnel',
//       createdAt: null
//     });
//     setEditingEvent(null);
//     setEventType(null);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     const newEvent = {
//       id: editingEvent ? editingEvent.id : Date.now(),
//       ...formData,
//       highlights: formData.highlights.filter(h => h.trim() !== ''),
//       createdAt: editingEvent ? editingEvent.createdAt : Date.now()
//     };

//     if (editingEvent) {
//       const oldStatus = editingEvent.status;
//       const newStatus = newEvent.status;
      
//       if (oldStatus === 'completed' && newStatus !== 'completed') {
//         setEvents(prev => ({
//           ...prev,
//           [activeTab]: prev[activeTab].filter(event => event.id !== editingEvent.id),
//           avenir: [...prev.avenir, newEvent]
//         }));
//         alert('Événement déplacé vers "Événements à venir"');
//       }
//       else if (oldStatus !== 'completed' && newStatus === 'completed') {
//         const targetTab = newEvent.type === 'personnel' ? 'personnels' : 'artistes';
//         setEvents(prev => ({
//           ...prev,
//           avenir: prev.avenir.filter(event => event.id !== editingEvent.id),
//           [targetTab]: [...prev[targetTab], newEvent]
//         }));
//         alert(`Événement déplacé vers "${targetTab === 'personnels' ? 'Événements Personnels' : 'Événements Artistes'}"`);
//       }
//       else {
//         setEvents(prev => ({
//           ...prev,
//           [activeTab]: prev[activeTab].map(event => 
//             event.id === editingEvent.id ? newEvent : event
//           )
//         }));
//         alert('Événement modifié avec succès');
//       }
//     } else {
//       setEvents(prev => ({
//         ...prev,
//         avenir: [...prev.avenir, newEvent]
//       }));
//       alert('Événement créé avec succès');
//     }

//     setShowModal(false);
//     resetForm();
//   };

//   const handleEdit = (event) => {
//     setEditingEvent(event);
//     setFormData({...event});
//     setEventType(event.type);
//     setShowModal(true);
//   };

//   const handleDelete = (id) => {
//     if (window.confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
//       setEvents(prev => ({
//         ...prev,
//         [activeTab]: prev[activeTab].filter(event => event.id !== id)
//       }));
//       alert('Événement supprimé avec succès');
//     }
//   };

//   const openCreateModal = (type) => {
//     setEventType(type);
//     setFormData(prev => ({ ...prev, type: type }));
//     setShowModal(true);
//   };

//   const addHighlight = () => {
//     setFormData(prev => ({
//       ...prev,
//       highlights: [...prev.highlights, '']
//     }));
//   };

//   const updateHighlight = (index, value) => {
//     const newHighlights = [...formData.highlights];
//     newHighlights[index] = value;
//     setFormData(prev => ({
//       ...prev,
//       highlights: newHighlights
//     }));
//   };

//   const removeHighlight = (index) => {
//     setFormData(prev => ({
//       ...prev,
//       highlights: prev.highlights.filter((_, i) => i !== index)
//     }));
//   };

//   const getTabIcon = (tab) => {
//     switch(tab) {
//       case 'personnels': return Users;
//       case 'artistes': return Music2;
//       case 'avenir': return Calendar;
//       default: return Star;
//     }
//   };

//   const getTabLabel = (tab) => {
//     switch(tab) {
//       case 'personnels': return 'Événements Personnels (Passés)';
//       case 'artistes': return 'Événements Artistes (Passés)';
//       case 'avenir': return 'Événements à Venir';
//       default: return 'Événements';
//     }
//   };

//   const getStatusBadge = (status) => {
//     const badges = {
//       completed: 'bg-green-500/20 text-green-400 border-green-500/30',
//       upcoming: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
//       ongoing: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
//     };
//     const labels = {
//       completed: 'Terminé',
//       upcoming: 'À venir',
//       ongoing: 'En cours'
//     };
//     return { class: badges[status], label: labels[status] };
//   };

//   const getTypeBadge = (type) => {
//     return type === 'personnel' 
//       ? { class: 'bg-purple-500/20 text-purple-400 border-purple-500/30', label: 'Personnel' }
//       : { class: 'bg-orange-500/20 text-orange-400 border-orange-500/30', label: 'Artiste' };
//   };

//   if (!isAuthenticated) {
//     return (
//       <div className="min-h-screen bg-black text-white flex items-center justify-center">
//         <div className="bg-gray-900 p-8 rounded-xl max-w-md w-full border border-red-600/20">
//           <h2 className="text-2xl font-bold text-red-500 mb-6 text-center">Connexion Admin</h2>
//           <form onSubmit={handleLogin}>
//             <input
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="Mot de passe"
//               className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white mb-4 focus:border-red-500 focus:outline-none"
//               required
//             />
//             <button
//               type="submit"
//               className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-bold transition-colors"
//             >
//               Se connecter
//             </button>
//           </form>
//           <p className="text-gray-500 text-sm text-center mt-4">
//             Mot de passe par défaut : admin123
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-200 text-white">
//       <div className="bg-gradient-to-r from-red-900 to-red-800 p-6">
//         <div className="container mx-auto flex justify-between items-center">
//           <div>
//             <h1 className="text-3xl lg:text-4xl font-bold mb-2">Dashboard Administrateur</h1>
//             <p className="text-red-100">Gestion des événements LaynoProd</p>
//           </div>
//           <button
//             onClick={() => setIsAuthenticated(false)}
//             className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded-lg text-sm"
//           >
//             Déconnexion
//           </button>
//         </div>
//       </div>

//       <div className="container mx-auto px-4 py-8">
//         <div className="flex flex-wrap gap-4 mb-8">
//           {['avenir', 'personnels', 'artistes'].map((tab) => {
//             const Icon = getTabIcon(tab);
//             return (
//               <button
//                 key={tab}
//                 onClick={() => setActiveTab(tab)}
//                 className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
//                   activeTab === tab
//                     ? 'bg-red-600 text-white shadow-lg'
//                     : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
//                 }`}
//               >
//                 <Icon className="h-5 w-5" />
//                 <span>{getTabLabel(tab)}</span>
//                 <span className="bg-black/30 px-2 py-1 rounded-full text-xs">
//                   {events[tab].length}
//                 </span>
//               </button>
//             );
//           })}
//         </div>

//         <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-6">
//           <p className="text-green-400 text-sm flex items-center">
//             <span className="mr-2">✓</span>
//             Synchronisation automatique avec les pages publiques
//           </p>
//         </div>

//         <div className="flex justify-between items-center mb-8">
//           <div>
//             <h2 className="text-2xl font-bold text-red-500">
//               {getTabLabel(activeTab)}
//             </h2>
//             <p className="text-gray-400">
//               {events[activeTab].length} événement{events[activeTab].length !== 1 ? 's' : ''}
//               {activeTab !== 'avenir' && ' - Nettoyage auto après 3 mois'}
//             </p>
//           </div>
          
//           {activeTab === 'avenir' && (
//             <div className="flex gap-3">
//               <button
//                 onClick={() => openCreateModal('personnel')}
//                 className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-bold flex items-center space-x-2 transition-all duration-300 transform hover:scale-105"
//               >
//                 <Users className="h-5 w-5" />
//                 <span>Personnel</span>
//               </button>
//               <button
//                 onClick={() => openCreateModal('artiste')}
//                 className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-bold flex items-center space-x-2 transition-all duration-300 transform hover:scale-105"
//               >
//                 <Music2 className="h-5 w-5" />
//                 <span>Artiste</span>
//               </button>
//             </div>
//           )}
//         </div>

//         {activeTab !== 'avenir' && (
//           <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-6">
//             <p className="text-blue-400 text-sm">
//               Ces événements sont visibles sur les pages publiques. Changez le statut pour les déplacer.
//             </p>
//           </div>
//         )}

//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {events[activeTab].map((event) => {
//             const statusBadge = getStatusBadge(event.status);
//             const typeBadge = getTypeBadge(event.type);
//             return (
//               <div
//                 key={event.id}
//                 className="bg-gray-900 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-red-600/20"
//               >
//                 <div className="relative">
//                   <img
//                     src={event.image || "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=200&fit=crop"}
//                     alt={event.title}
//                     className="w-full h-48 object-cover"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
//                   <div className="absolute top-4 right-4 flex flex-col gap-2">
//                     <div className={`px-3 py-1 rounded-full text-xs font-bold border ${statusBadge.class}`}>
//                       {statusBadge.label}
//                     </div>
//                     <div className={`px-3 py-1 rounded-full text-xs font-bold border ${typeBadge.class}`}>
//                       {typeBadge.label}
//                     </div>
//                   </div>
//                 </div>

//                 <div className="p-6">
//                   <h3 className="text-xl font-bold text-red-500 mb-2">{event.title}</h3>
//                   {event.artist && (
//                     <p className="text-gray-400 font-medium mb-3">{event.artist}</p>
//                   )}

//                   <div className="space-y-2 mb-4 text-sm">
//                     <div className="flex items-center text-gray-400">
//                       <Calendar className="h-4 w-4 mr-2 text-red-500" />
//                       {new Date(event.date).toLocaleDateString('fr-FR')}
//                     </div>
//                     <div className="flex items-center text-gray-400">
//                       <MapPin className="h-4 w-4 mr-2 text-red-500" />
//                       {event.location}
//                     </div>
//                     {event.attendees && (
//                       <div className="flex items-center text-gray-400">
//                         <Users className="h-4 w-4 mr-2 text-red-500" />
//                         {event.attendees}
//                       </div>
//                     )}
//                   </div>

//                   <p className="text-gray-300 text-sm mb-4 line-clamp-2">
//                     {event.description}
//                   </p>

//                   <div className="flex flex-wrap gap-2 mb-4">
//                     {event.highlights.slice(0, 2).map((highlight, idx) => (
//                       <span
//                         key={idx}
//                         className="bg-red-600/20 text-red-400 px-2 py-1 rounded-full text-xs font-medium border border-red-600/30"
//                       >
//                         {highlight}
//                       </span>
//                     ))}
//                     {event.highlights.length > 2 && (
//                       <span className="text-gray-500 text-xs">+{event.highlights.length - 2}</span>
//                     )}
//                   </div>

//                   <div className="flex space-x-2">
//                     <button
//                       onClick={() => handleEdit(event)}
//                       className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-2 rounded-lg flex items-center justify-center space-x-1 transition-colors"
//                     >
//                       <Edit className="h-4 w-4" />
//                       <span>Modifier</span>
//                     </button>
//                     <button
//                       onClick={() => handleDelete(event.id)}
//                       className="bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white p-2 rounded-lg transition-all duration-300"
//                     >
//                       <Trash2 className="h-4 w-4" />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             );
//           })}

//           {events[activeTab].length === 0 && (
//             <div className="col-span-full text-center py-12">
//               <div className="text-gray-500 mb-4">
//                 <Calendar className="h-16 w-16 mx-auto mb-4 opacity-50" />
//                 <h3 className="text-xl font-bold mb-2">Aucun événement</h3>
//                 <p>
//                   {activeTab === 'avenir' 
//                     ? 'Créez votre premier événement en choisissant Personnel ou Artiste' 
//                     : 'Les événements terminés apparaîtront ici automatiquement'}
//                 </p>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>

//       {showModal && (
//         <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 overflow-y-auto">
//           <div className="bg-gray-900 rounded-xl max-w-2xl w-full my-8">
//             <div className="p-6 border-b border-gray-800">
//               <div className="flex justify-between items-center">
//                 <h2 className="text-2xl font-bold text-red-500">
//                   {editingEvent ? 'Modifier l\'événement' : `Nouvel événement ${eventType === 'personnel' ? 'Personnel' : 'Artiste'}`}
//                 </h2>
//                 <button
//                   onClick={() => {
//                     setShowModal(false);
//                     resetForm();
//                   }}
//                   className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-gray-800"
//                 >
//                   <X className="h-6 w-6" />
//                 </button>
//               </div>
//             </div>

//             <form onSubmit={handleSubmit} className="p-6 space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-2">
//                     Titre de l'événement *
//                   </label>
//                   <input
//                     type="text"
//                     value={formData.title}
//                     onChange={(e) => setFormData(prev => ({...prev, title: e.target.value}))}
//                     className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
//                     required
//                   />
//                 </div>

//                 {(formData.type === 'artiste' || eventType === 'artiste') && (
//                   <div>
//                     <label className="block text-sm font-medium text-gray-300 mb-2">
//                       Artiste
//                     </label>
//                     <input
//                       type="text"
//                       value={formData.artist}
//                       onChange={(e) => setFormData(prev => ({...prev, artist: e.target.value}))}
//                       className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
//                     />
//                   </div>
//                 )}
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-2">
//                     Date *
//                   </label>
//                   <input
//                     type="date"
//                     value={formData.date}
//                     onChange={(e) => setFormData(prev => ({...prev, date: e.target.value}))}
//                     className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
//                     required
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-2">
//                     Lieu *
//                   </label>
//                   <input
//                     type="text"
//                     value={formData.location}
//                     onChange={(e) => setFormData(prev => ({...prev, location: e.target.value}))}
//                     className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
//                     required
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-2">
//                     Participants/Audience
//                   </label>
//                   <input
//                     type="text"
//                     value={formData.attendees}
//                     onChange={(e) => setFormData(prev => ({...prev, attendees: e.target.value}))}
//                     placeholder="ex: 150 invités ou 5,000+ spectateurs"
//                     className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-300 mb-2">
//                     Statut
//                   </label>
//                   <select
//                     value={formData.status}
//                     onChange={(e) => setFormData(prev => ({...prev, status: e.target.value}))}
//                     className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
//                   >
//                     <option value="upcoming">À venir</option>
//                     <option value="ongoing">En cours</option>
//                     <option value="completed">Terminé</option>
//                   </select>
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-2">
//                   URL de l'image
//                 </label>
//                 <input
//                   type="text"
//                   value={formData.image}
//                   onChange={(e) => setFormData(prev => ({...prev, image: e.target.value}))}
//                   placeholder="https://exemple.com/image.jpg ou /mon-image.jpg"
//                   className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
//                 />
//                 <p className="text-gray-500 text-xs mt-1">
//                   Mettez l'image dans le dossier public/ et utilisez /nom-image.jpg
//                 </p>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-2">
//                   Description *
//                 </label>
//                 <textarea
//                   value={formData.description}
//                   onChange={(e) => setFormData(prev => ({...prev, description: e.target.value}))}
//                   rows="4"
//                   className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
//                   required
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-2">
//                   Points forts
//                 </label>
//                 {formData.highlights.map((highlight, index) => (
//                   <div key={index} className="flex gap-2 mb-2">
//                     <input
//                       type="text"
//                       value={highlight}
//                       onChange={(e) => updateHighlight(index, e.target.value)}
//                       placeholder="Point fort..."
//                       className="flex-1 bg-gray-800 border border-gray-700 rounded-lg p-2 text-white focus:border-red-500 focus:outline-none"
//                     />
//                     {formData.highlights.length > 1 && (
//                       <button
//                         type="button"
//                         onClick={() => removeHighlight(index)}
//                         className="text-red-500 hover:text-red-400 p-2"
//                       >
//                         <X className="h-4 w-4" />
//                       </button>
//                     )}
//                   </div>
//                 ))}
//                 <button
//                   type="button"
//                   onClick={addHighlight}
//                   className="text-red-500 hover:text-red-400 text-sm flex items-center space-x-1 mt-2"
//                 >
//                   <Plus className="h-4 w-4" />
//                   <span>Ajouter un point fort</span>
//                 </button>
//               </div>

//               <div className="flex space-x-4 pt-6 border-t border-gray-800">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setShowModal(false);
//                     resetForm();
//                   }}
//                   className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-medium transition-colors"
//                 >
//                   Annuler
//                 </button>
//                 <button
//                   type="submit"
//                   className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-bold flex items-center justify-center space-x-2 transition-all duration-300"
//                 >
//                   <Save className="h-5 w-5" />
//                   <span>{editingEvent ? 'Mettre à jour' : 'Créer'}</span>
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default AdminDashboard;




import React, { useState, useEffect, useRef } from 'react';
import { Plus, Edit, Trash2, Calendar, MapPin, Users, Music2, Star, Save, X } from 'lucide-react';
import { db } from '../firebase/config';
import { getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { collection, addDoc, setDoc, doc, deleteDoc, onSnapshot, getDocs, Timestamp } from 'firebase/firestore';

const AdminDashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const auth = getAuth();
  const [activeTab, setActiveTab] = useState('avenir');
  const [showModal, setShowModal] = useState(false);
  const [eventType, setEventType] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);
  const [events, setEvents] = useState({
    personnels: [],
    artistes: [],
    avenir: []
  });
  const isInitialMount = useRef(true);

  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    date: '',
    location: '',
    attendees: '',
    description: '',
    highlights: [''],
    image: '',
    status: 'upcoming',
    type: 'personnel',
    createdAt: null
  });

  // Gérer la connexion
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setIsAuthenticated(true);
      setError('');
    } catch (error) {
      console.error('Erreur de connexion:', error);
      setError(`Erreur de connexion: ${error.message}`);
    }
  };

  // Gérer la déconnexion
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsAuthenticated(false);
      setEmail('');
      setPassword('');
    } catch (error) {
      console.error('Erreur de déconnexion:', error);
      setError(`Erreur de déconnexion: ${error.message}`);
    }
  };

  // Charger et trier les événements depuis Firestore
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'events'), (snapshot) => {
      const allEvents = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      console.log('Événements chargés depuis Firestore:', allEvents);

      // Trier les événements
      const sortedEvents = {
        personnels: allEvents
          .filter(event => event.type === 'personnel' && event.status === 'completed')
          .sort((a, b) => new Date(b.date) - new Date(a.date)),
        artistes: allEvents
          .filter(event => event.type === 'artiste' && event.status === 'completed')
          .sort((a, b) => new Date(b.date) - new Date(a.date)),
        avenir: allEvents
          .filter(event => event.status === 'upcoming' || event.status === 'ongoing')
          .sort((a, b) => new Date(a.date) - new Date(b.date))
      };

      setEvents(sortedEvents);
    }, (error) => {
      console.error('Erreur lors du chargement des événements:', error);
    });

    return () => unsubscribe();
  }, []);

  // Gestion automatique des statuts
  useEffect(() => {
    const checkAndUpdateEvents = async () => {
      console.log('Vérification des statuts en cours...');
      const now = new Date();
      const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      const threeMonthsAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);

      try {
        const snapshot = await getDocs(collection(db, 'events'));
        let hasChanges = false;

        for (const doc of snapshot.docs) {
          const event = { id: doc.id, ...doc.data() };
          const eventDate = new Date(event.date);

          if (eventDate < now && event.status !== 'completed') {
            await setDoc(doc(db, 'events', event.id), { ...event, status: 'completed' }, { merge: true });
            hasChanges = true;
            console.log(`Événement ${event.title} passé à completed`);
          } else if (eventDate <= sevenDaysFromNow && eventDate >= now && event.status === 'upcoming') {
            await setDoc(doc(db, 'events', event.id), { ...event, status: 'ongoing' }, { merge: true });
            hasChanges = true;
            console.log(`Événement ${event.title} passé à ongoing`);
          } else if (eventDate < threeMonthsAgo && event.status === 'completed') {
            await deleteDoc(doc(db, 'events', event.id));
            hasChanges = true;
            console.log(`Événement ${event.title} supprimé (plus de 3 mois)`);
          }
        }

        if (hasChanges) {
          console.log('Mise à jour des statuts ou suppression effectuée');
        }
      } catch (error) {
        console.error('Erreur lors de la mise à jour des statuts:', error);
      }
    };

    checkAndUpdateEvents();
    const interval = setInterval(checkAndUpdateEvents, 30000);
    const timeout = setTimeout(checkAndUpdateEvents, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  const resetForm = () => {
    setFormData({
      title: '',
      artist: '',
      date: '',
      location: '',
      attendees: '',
      description: '',
      highlights: [''],
      image: '',
      status: 'upcoming',
      type: 'personnel',
      createdAt: null
    });
    setEditingEvent(null);
    setEventType(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Déterminer le statut en fonction de la date
    const eventDate = new Date(formData.date);
    const now = new Date();
    const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    let status = 'upcoming';
    if (eventDate < now) {
      status = 'completed';
    } else if (eventDate <= sevenDaysFromNow && eventDate >= now) {
      status = 'ongoing';
    }

    const newEvent = {
      id: editingEvent ? editingEvent.id : Date.now().toString(),
      ...formData,
      highlights: formData.highlights.filter(h => h.trim() !== ''),
      attendees: formData.attendees || 'Non spécifié', // Valeur par défaut
      description: formData.description || 'Description à venir', // Valeur par défaut
      artist: formData.artist || (formData.type === 'artiste' ? 'Artiste à confirmer' : ''), // Valeur par défaut
      createdAt: editingEvent ? editingEvent.createdAt : Timestamp.now(),
      status
    };

    console.log('Données envoyées à Firestore:', newEvent);

    try {
      if (editingEvent) {
        const oldStatus = editingEvent.status;
        await setDoc(doc(db, 'events', editingEvent.id), {
          ...newEvent,
          createdAt: editingEvent.createdAt instanceof Timestamp 
            ? editingEvent.createdAt 
            : Timestamp.fromDate(new Date(editingEvent.createdAt))
        }, { merge: true });
        
        if (oldStatus === 'completed' && newEvent.status !== 'completed') {
          alert('Événement déplacé vers "Événements à venir"');
        } else if (oldStatus !== 'completed' && newEvent.status === 'completed') {
          alert(`Événement déplacé vers "${newEvent.type === 'personnel' ? 'Événements Personnels' : 'Événements Artistes'}"`);
        } else {
          alert('Événement modifié avec succès');
        }
      } else {
        await addDoc(collection(db, 'events'), newEvent);
        alert('Événement créé avec succès');
      }

      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error('Erreur lors de la sauvegarde de l\'événement:', error);
      alert(`Erreur lors de la sauvegarde de l'événement: ${error.message}`);
    }
  };

  const handleEdit = (event) => {
    setEditingEvent(event);
    setFormData({ ...event });
    setEventType(event.type);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet événement ?')) {
      try {
        await deleteDoc(doc(db, 'events', id));
        alert('Événement supprimé avec succès');
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
        alert(`Erreur lors de la suppression de l'événement: ${error.message}`);
      }
    }
  };

  const openCreateModal = (type) => {
    setEventType(type);
    setFormData(prev => ({ ...prev, type: type }));
    setShowModal(true);
  };

  const addHighlight = () => {
    setFormData(prev => ({
      ...prev,
      highlights: [...prev.highlights, '']
    }));
  };

  const updateHighlight = (index, value) => {
    const newHighlights = [...formData.highlights];
    newHighlights[index] = value;
    setFormData(prev => ({
      ...prev,
      highlights: newHighlights
    }));
  };

  const removeHighlight = (index) => {
    setFormData(prev => ({
      ...prev,
      highlights: prev.highlights.filter((_, i) => i !== index)
    }));
  };

  const getTabIcon = (tab) => {
    switch(tab) {
      case 'personnels': return Users;
      case 'artistes': return Music2;
      case 'avenir': return Calendar;
      default: return Star;
    }
  };

  const getTabLabel = (tab) => {
    switch(tab) {
      case 'personnels': return 'Événements Personnels (Passés)';
      case 'artistes': return 'Événements Artistes (Passés)';
      case 'avenir': return 'Événements à Venir';
      default: return 'Événements';
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      completed: 'bg-green-500/20 text-green-400 border-green-500/30',
      upcoming: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      ongoing: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
    };
    const labels = {
      completed: 'Terminé',
      upcoming: 'À venir',
      ongoing: 'En cours'
    };
    return { class: badges[status], label: labels[status] };
  };

  const getTypeBadge = (type) => {
    return type === 'personnel' 
      ? { class: 'bg-purple-500/20 text-purple-400 border-purple-500/30', label: 'Personnel' }
      : { class: 'bg-orange-500/20 text-orange-400 border-orange-500/30', label: 'Artiste' };
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="bg-gray-900 p-8 rounded-xl max-w-md w-full border border-red-600/20">
          <h2 className="text-2xl font-bold text-red-500 mb-6 text-center">Connexion Administrateur</h2>
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@laynoprod.com"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-300 mb-2">Mot de passe</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mot de passe"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
                required
              />
            </div>
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-bold transition-colors"
            >
              Se connecter
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-200 text-white">
      <div className="bg-gradient-to-r from-red-900 to-red-800 p-6">
        <div className="container mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold mb-2">Dashboard Administrateur</h1>
            <p className="text-red-100">Gestion des événements LaynoProd</p>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded-lg text-sm"
          >
            Déconnexion
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-4 mb-8">
          {['avenir', 'personnels', 'artistes'].map((tab) => {
            const Icon = getTabIcon(tab);
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-red-600 text-white shadow-lg'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{getTabLabel(tab)}</span>
                <span className="bg-black/30 px-2 py-1 rounded-full text-xs">
                  {events[tab].length}
                </span>
              </button>
            );
          })}
        </div>

        <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-6">
          <p className="text-green-400 text-sm flex items-center">
            <span className="mr-2">✓</span>
            Synchronisation automatique avec les pages publiques
          </p>
        </div>

        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-red-500">
              {getTabLabel(activeTab)}
            </h2>
            <p className="text-gray-400">
              {events[activeTab].length} événement{events[activeTab].length !== 1 ? 's' : ''}
              {activeTab !== 'avenir' && ' - Nettoyage auto après 3 mois'}
            </p>
          </div>
          
          {activeTab === 'avenir' && (
            <div className="flex gap-3">
              <button
                onClick={() => openCreateModal('personnel')}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-bold flex items-center space-x-2 transition-all duration-300 transform hover:scale-105"
              >
                <Users className="h-5 w-5" />
                <span>Personnel</span>
              </button>
              <button
                onClick={() => openCreateModal('artiste')}
                className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-bold flex items-center space-x-2 transition-all duration-300 transform hover:scale-105"
              >
                <Music2 className="h-5 w-5" />
                <span>Artiste</span>
              </button>
            </div>
          )}
        </div>

        {activeTab !== 'avenir' && (
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-6">
            <p className="text-blue-400 text-sm">
              Ces événements sont visibles sur les pages publiques. Changez le statut pour les déplacer.
            </p>
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events[activeTab].map((event) => {
            const statusBadge = getStatusBadge(event.status);
            const typeBadge = getTypeBadge(event.type);
            return (
              <div
                key={event.id}
                className="bg-gray-900 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-red-600/20 w-full"
              >
                <div className="relative">
                  <img
                    src={event.image || "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=200&fit=crop"}
                    alt={event.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <div className={`px-3 py-1 rounded-full text-xs font-bold border ${statusBadge.class}`}>
                      {statusBadge.label}
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-bold border ${typeBadge.class}`}>
                      {typeBadge.label}
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-red-500 mb-2">{event.title}</h3>
                  {event.artist && (
                    <p className="text-gray-400 font-medium mb-3">{event.artist}</p>
                  )}

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center text-gray-400">
                      <Calendar className="h-4 w-4 mr-2 text-red-500" />
                      {new Date(event.date).toLocaleDateString('fr-FR')}
                    </div>
                    <div className="flex items-center text-gray-400">
                      <MapPin className="h-4 w-4 mr-2 text-red-500" />
                      {event.location}
                    </div>
                    <div className="flex items-center text-gray-400">
                      <Users className="h-4 w-4 mr-2 text-red-500" />
                      {event.attendees || 'Non spécifié'}
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                    {event.description || 'Description à venir'}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {(event.highlights || []).slice(0, 2).map((highlight, idx) => (
                      <span
                        key={idx}
                        className="bg-red-600/20 text-red-400 px-2 py-1 rounded-full text-xs font-medium border border-red-600/30"
                      >
                        {highlight}
                      </span>
                    ))}
                    {event.highlights && event.highlights.length > 2 && (
                      <span className="text-gray-500 text-xs">+{event.highlights.length - 2}</span>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(event)}
                      className="flex-1 bg-gray-800 hover:bg-gray-700 text-white py-2 rounded-lg flex items-center justify-center space-x-1 transition-colors"
                    >
                      <Edit className="h-4 w-4" />
                      <span>Modifier</span>
                    </button>
                    <button
                      onClick={() => handleDelete(event.id)}
                      className="bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white p-2 rounded-lg transition-all duration-300"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {events[activeTab].length === 0 && (
            <div className="col-span-full text-center py-12">
              <div className="text-gray-500 mb-4">
                <Calendar className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-bold mb-2">Aucun événement</h3>
                <p>
                  {activeTab === 'avenir' 
                    ? 'Créez votre premier événement en choisissant Personnel ou Artiste' 
                    : 'Les événements terminés apparaîtront ici automatiquement'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-gray-900 rounded-xl max-w-2xl w-full my-8">
            <div className="p-6 border-b border-gray-800">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-red-500">
                  {editingEvent ? 'Modifier l\'événement' : `Nouvel événement ${eventType === 'personnel' ? 'Personnel' : 'Artiste'}`}
                </h2>
                <button
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-gray-800"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Titre de l'événement *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({...prev, title: e.target.value}))}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
                    required
                  />
                </div>

                {(formData.type === 'artiste' || eventType === 'artiste') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Artiste
                    </label>
                    <input
                      type="text"
                      value={formData.artist}
                      onChange={(e) => setFormData(prev => ({...prev, artist: e.target.value}))}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Date *
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData(prev => ({...prev, date: e.target.value}))}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Lieu *
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({...prev, location: e.target.value}))}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Participants/Audience
                  </label>
                  <input
                    type="text"
                    value={formData.attendees}
                    onChange={(e) => setFormData(prev => ({...prev, attendees: e.target.value}))}
                    placeholder="ex: 150 invités ou 5,000+ spectateurs"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Statut (automatique selon la date)
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData(prev => ({...prev, status: e.target.value}))}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
                    disabled
                  >
                    <option value="upcoming">À venir</option>
                    <option value="ongoing">En cours</option>
                    <option value="completed">Terminé</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  URL de l'image
                </label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData(prev => ({...prev, image: e.target.value}))}
                  placeholder="https://exemple.com/image.jpg ou /mon-image.jpg"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
                />
                <p className="text-gray-500 text-xs mt-1">
                  Mettez l'image dans le dossier public/ et utilisez /nom-image.jpg
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({...prev, description: e.target.value}))}
                  rows="4"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white focus:border-red-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Points forts
                </label>
                {formData.highlights.map((highlight, index) => (
                  <div key={index} className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={highlight}
                      onChange={(e) => updateHighlight(index, e.target.value)}
                      placeholder="Point fort..."
                      className="flex-1 bg-gray-800 border border-gray-700 rounded-lg p-2 text-white focus:border-red-500 focus:outline-none"
                    />
                    {formData.highlights.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeHighlight(index)}
                        className="text-red-500 hover:text-red-400 p-2"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addHighlight}
                  className="text-red-500 hover:text-red-400 text-sm flex items-center space-x-1 mt-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>Ajouter un point fort</span>
                </button>
              </div>

              <div className="flex space-x-4 pt-6 border-t border-gray-800">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-lg font-medium transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-bold flex items-center justify-center space-x-2 transition-all duration-300"
                >
                  <Save className="h-5 w-5" />
                  <span>{editingEvent ? 'Mettre à jour' : 'Créer'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;