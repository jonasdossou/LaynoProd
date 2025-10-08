
"use client"

import React, { useState, useCallback, useEffect, useMemo, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Ticket, Users, Crown, CreditCard, Star, Download } from "lucide-react"
import { sendTicket } from "../api/send-ticket.js"
import useFedaPay from '../hooks/useFedaPay'
import { FedaCheckoutButton } from 'fedapay-reactjs' // AJOUT : Importer FedaCheckoutButton

class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null, resetKey: 0 }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  resetError = () => {
    this.setState({ hasError: false, error: null, resetKey: this.state.resetKey + 1 })
    if (this.props.onReset) {
      this.props.onReset()
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">Une erreur est survenue : {this.state.error?.message}</p>
          <Button onClick={this.resetError} className="mt-2 bg-red-600 hover:bg-red-700 text-white">
            Réessayer
          </Button>
        </div>
      )
    }
    return this.props.children
  }
}

export function TicketingSection() {
  const [selectedTicket, setSelectedTicket] = useState("")
  const [quantity, setQuantity] = useState(1)
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    partnerName: "",
    vipPreferences: "",
  })
  const [resetKey, setResetKey] = useState(0)
  const fedaPayContainerRef = useRef(null)

  // AJOUT : Définir formatAmount
  const formatAmount = useCallback((amount) => {
    return Math.round(Number(amount));
  }, []);

  // AJOUT : Clé publique FedaPay (idéalement dans .env.local)
  const FEDAPAY_PUBLIC_KEY = 'pk_sandbox_1EVf1ZdOyBvz1B3tqyPWH1Xc'; // Remplacer par process.env.NEXT_PUBLIC_FEDAPAY_PUBLIC_KEY en prod

  const ticketTypes = [
    {
      id: "unique",
      name: "Ticket Unique",
      price: 3000,
      originalPrice: 3500,
      description: "Accès standard à l'événement",
      icon: Ticket,
      features: ["Accès général", "Vestiaire inclus", "1 boisson offerte"],
      color: "bg-green-50 border-green-300 hover:border-green-400",
      gradient: "from-green-500 to-emerald-600",
      popular: false,
    },
    {
      id: "couple",
      name: "Ticket Couple",
      price: 5000,
      originalPrice: 6000,
      description: "Forfait pour 2 personnes",
      icon: Users,
      features: [
        "Accès pour 2 personnes",
        "Vestiaire inclus",
        "2 boissons offertes",
        "Photo souvenir",
        "Places côte à côte garanties",
      ],
      color: "bg-pink-50 border-pink-300 hover:border-pink-400",
      gradient: "from-pink-500 to-rose-600",
      popular: true,
    },
    {
      id: "vip",
      name: "Place VIP",
      price: 10000,
      originalPrice: 12000,
      description: "Expérience premium exclusive",
      icon: Crown,
      features: [
        "Accès VIP exclusif",
        "Carré privilégié devant scène",
        "Boissons premium offertes",
        "Meet & Greet avec artistes",
        "Parking VIP inclus",
        "Service conciergerie",
      ],
      color: "bg-purple-50 border-purple-300 hover:border-purple-400",
      gradient: "from-purple-500 to-violet-600",
      popular: false,
    },
  ]

  const fedaPayOptions = useMemo(() => {
    const selectedType = ticketTypes.find((t) => t.id === selectedTicket);
    return {
      public_key: FEDAPAY_PUBLIC_KEY, // AJOUT : Clé publique obligatoire
      transaction: {
        amount: formatAmount((selectedType?.price || 0) * quantity),
        description: `Achat billet ${selectedType?.name || ''}`,
      },
      currency: { iso: 'XOF' },
      customer: {
        name: customerInfo.name,
        email: customerInfo.email,
      },
      button: {
        class: 'w-full bg-red-600 hover:bg-red-700 text-white py-4 text-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center rounded-lg', // Style du bouton
        text: 'Payer et générer mon ticket PDF',
      },
      onComplete: (resp) => {
        const FedaPay = window['FedaPay'];
        if (resp.reason === FedaPay.DIALOG_DISMISSED) {
          alert('Vous avez fermé la boite de dialogue');
        } else {
          alert('Transaction terminée : ' + resp.reason);
          setTransactionData(resp.transaction); // Mettre à jour transactionData
          setSuccess(true); // Déclencher handlePurchase
        }
        console.log('Transaction FedaPay:', resp.transaction);
      },
    };
  }, [selectedTicket, quantity, customerInfo, formatAmount, FEDAPAY_PUBLIC_KEY])

  const { handlePayment, loading, error, success, transactionData, setTransactionData, setSuccess, reset } = useFedaPay({
    ...fedaPayOptions,
    formatAmount,
  });

  const generateTicket = useCallback((ticketData) => {
    const ticketId = `TKT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    const qrCodeData = `TICKET:${ticketId} | EVENT : Concert Musical|NAME:${ticketData.name}|TYPE:${ticketData.ticketType}|DATE:${new Date().toISOString()}`
    return {
      id: ticketId,
      qrCode: qrCodeData,
      ...ticketData,
    }
  }, [])

  const generateTicketPDF = useCallback(async (ticketData) => {
    const { jsPDF } = await import("jspdf")
    const QRCode = await import("qrcode")
    const doc = new jsPDF({
  format: [210, 355] // Largeur: 210mm, Hauteur: 350mm (au lieu des 297mm par défaut)
})
    

    // Couleurs du site (style LaynoProd)
  const primaryRed = [227, 6, 19] // Rouge principal #E30613
  const bordeaux = [90, 15, 15] // Bordeaux #5A0F0F
  const lightGray = [245, 245, 245] // Gris clair #F5F5F5
  const darkText = [51, 51, 51] // Gris foncé #333333
  const white = [255, 255, 255] // Blanc


   // Header avec le rouge principal du site
  doc.setFillColor(...primaryRed)
  doc.rect(0, 0, 210, 50, "F")

  // Titre centré avec le nom de l'événement
  doc.setTextColor(...white)
  doc.setFontSize(20)
  doc.setFont("helvetica", "bold")
  const eventTitle = `TICKET ÉVÉNEMENT "${ticketData.eventName || 'LAYNOPROD'}"`
  const titleWidth = doc.getStringUnitWidth(eventTitle) * doc.internal.getFontSize() / doc.internal.scaleFactor
  const titleX = (210 - titleWidth) / 2
  doc.text(eventTitle, titleX, 25)

  // Sous-titre centré
  doc.setFontSize(14)
  doc.setFont("helvetica", "normal")
  const subtitle = "Votre pass pour une soirée inoubliable"
  const subtitleWidth = doc.getStringUnitWidth(subtitle) * doc.internal.getFontSize() / doc.internal.scaleFactor
  const subtitleX = (210 - subtitleWidth) / 2
  doc.text(subtitle, subtitleX, 40)

  // ID centré avec fond bordeaux
  doc.setFillColor(...bordeaux)
  doc.rect(20, 45, 170, 10, "F")
  doc.setFontSize(12)
  doc.setFont("helvetica", "bold")
  doc.setTextColor(...white)
  const ticketId = `ID: ${ticketData.id}`
  const idWidth = doc.getStringUnitWidth(ticketId) * doc.internal.getFontSize() / doc.internal.scaleFactor
  const idX = (210 - idWidth) / 2
  doc.text(ticketId, idX, 52)

  // Section principale avec fond gris clair
  doc.setFillColor(...lightGray)
  doc.rect(15, 65, 180, 100, "F")

    let yPos = 80

  // Première ligne: Nom et Type de ticket
  doc.setFontSize(10)
  doc.setFont("helvetica", "bold")
  doc.setTextColor(...primaryRed)
  doc.text("NOM DU TITULAIRE", 25, yPos)
  doc.text("TYPE DE TICKET", 115, yPos)

  doc.setFontSize(14)
  doc.setFont("helvetica", "normal")
  doc.setTextColor(...darkText)
  doc.text(ticketData.name, 25, yPos + 8)
  doc.text(ticketData.ticketType, 115, yPos + 8)

   yPos += 25

  // Deuxième ligne: Quantité et Prix
  doc.setFontSize(10)
  doc.setFont("helvetica", "bold")
  doc.setTextColor(...primaryRed)
  doc.text("QUANTITÉ", 25, yPos)
  doc.text("PRIX TOTAL", 115, yPos)

  doc.setFontSize(14)
  doc.setFont("helvetica", "normal")
  doc.setTextColor(...darkText)
  doc.text(ticketData.quantity.toString(), 25, yPos + 8)
  doc.text(`${ticketData.totalAmount} FCFA`, 115, yPos + 8)

   yPos += 25

  // Troisième ligne: Date et Email
  doc.setFontSize(10)
  doc.setFont("helvetica", "bold")
  doc.setTextColor(...primaryRed)
  doc.text("DATE ÉVÉNEMENT", 25, yPos)
  doc.text("EMAIL", 115, yPos)

  doc.setFontSize(14)
  doc.setFont("helvetica", "normal")
  doc.setTextColor(...darkText)
  doc.text(ticketData.eventDate, 25, yPos + 8)
  doc.text(ticketData.email, 115, yPos + 8)

  yPos += 25

  // Quatrième ligne: Téléphone (nouveau champ)
  doc.setFontSize(10)
  doc.setFont("helvetica", "bold")
  doc.setTextColor(...primaryRed)
  doc.text("TÉLÉPHONE", 25, yPos)

  doc.setFontSize(14)
  doc.setFont("helvetica", "normal")
  doc.setTextColor(...darkText)
  doc.text(ticketData.phone || "Non renseigné", 25, yPos + 8)

     yPos += 35

  // Section Code QR centré
  doc.setFontSize(14)
  doc.setFont("helvetica", "bold")
  doc.setTextColor(...darkText)
  const qrTitle = "Code de Sécurité"
  const qrTitleWidth = doc.getStringUnitWidth(qrTitle) * doc.internal.getFontSize() / doc.internal.scaleFactor
  const qrTitleX = (210 - qrTitleWidth) / 2
  doc.text(qrTitle, qrTitleX, yPos)

   yPos += 10

  // Cadre pour QR Code centré
  const qrFrameWidth = 150
  const qrFrameX = (210 - qrFrameWidth) / 2
  doc.setDrawColor(...bordeaux)
  doc.setLineWidth(1)
  doc.setLineDashPattern([3, 3], 0)
  doc.rect(qrFrameX, yPos, qrFrameWidth, 50)


    try {
      const qrCodeDataURL = await QRCode.toDataURL(ticketData.qrCode, {
        width: 80,
      margin: 2,
      color: {
        dark: "#000000ff", // Bordeaux pour le QR
        light: "#FFFFFF",
      },
      })

      const qrSize = 40
    const qrX = (210 - qrSize) / 2
    doc.addImage(qrCodeDataURL, "PNG", qrX, yPos + 5, qrSize, qrSize)

    // Code de sécurité sous le QR (centré)
    doc.setFontSize(8)
    doc.setFont("helvetica", "normal")
    doc.setTextColor(...darkText)
    const shortCode = ticketData.qrCode.substring(0, 40) + "..."
    const codeWidth = doc.getStringUnitWidth(shortCode) * doc.internal.getFontSize() / doc.internal.scaleFactor
    const codeX = (210 - codeWidth) / 2
    doc.text(shortCode, codeX, yPos + 50)
  } catch (error) {
    // Fallback si le QR ne peut pas être généré
    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    doc.setTextColor(...darkText)
    const qrText = doc.splitTextToSize(ticketData.qrCode, 140)
    doc.text(qrText, qrFrameX + 5, yPos + 17)
  }

    yPos += 60

  doc.setLineDashPattern([], 0) // Reset line pattern

  // Instructions centrées
  doc.setFontSize(10)
  doc.setFont("helvetica", "italic")
  doc.setTextColor(...darkText)
  const instruction = "Présentez ce code à l'entrée"
  const instrWidth = doc.getStringUnitWidth(instruction) * doc.internal.getFontSize() / doc.internal.scaleFactor
  const instrX = (210 - instrWidth) / 2
  doc.text(instruction, instrX, yPos)

  yPos += 15

  // Section instructions avec couleur bordeaux
  doc.setFillColor(254, 240, 238) // Rouge très clair pour les instructions
  doc.rect(20, yPos, 170, 40, "F")

  doc.setFontSize(12)
  doc.setFont("helvetica", "bold")
  doc.setTextColor(...bordeaux)
  doc.text("Instructions Importantes", 25, yPos + 10)

  doc.setFontSize(9)
  doc.setFont("helvetica", "normal")
  doc.setTextColor(...darkText)
  const instructions = [
    "• Conservez ce ticket sur votre téléphone ou imprimez-le",
    "• Arrivez 30 minutes avant le début de l'événement",
    "• Pièce d'identité obligatoire à l'entrée",
    "• Ticket nominatif et non transférable",
  ]
    instructions.forEach((instruction, index) => {
    doc.text(instruction, 25, yPos + 18 + index * 4)
  })

  yPos += 50

  // Footer avec couleurs du site
  doc.setFillColor(...lightGray)
  doc.rect(0, yPos, 210, 30, "F")

  // Titre centré
  doc.setFontSize(14)
  doc.setFont("helvetica", "bold")
  doc.setTextColor(...primaryRed)
  const footerTitle = ticketData.eventName || "Événement Musical LaynoProd"
  const footerTitleWidth = doc.getStringUnitWidth(footerTitle) * doc.internal.getFontSize() / doc.internal.scaleFactor
  const footerTitleX = (210 - footerTitleWidth) / 2
  doc.text(footerTitle, footerTitleX, yPos + 10)

  // Contact centré
  doc.setFontSize(10)
  doc.setFont("helvetica", "normal")
  doc.setTextColor(...darkText)
  const contact = "Contact: support@laynoprod.com"
  const contactWidth = doc.getStringUnitWidth(contact) * doc.internal.getFontSize() / doc.internal.scaleFactor
  const contactX = (210 - contactWidth) / 2
  doc.text(contact, contactX, yPos + 18)

  // Date de génération centrée
  doc.setFontSize(8)
  const dateGeneration = `Généré le ${new Date().toLocaleString("fr-FR")}`
  const dateWidth = doc.getStringUnitWidth(dateGeneration) * doc.internal.getFontSize() / doc.internal.scaleFactor
  const dateX = (210 - dateWidth) / 2
  doc.text(dateGeneration, dateX, yPos + 25)

  // Sauvegarder le PDF
  doc.save(`ticket-${ticketData.eventName?.replace(/[^a-zA-Z0-9]/g, '-') || 'laynoprod'}-${ticketData.id}.pdf`)
}, [])

  const handlePurchase = useCallback(async (transactionData) => {
    if (!selectedTicket || !customerInfo.name || !customerInfo.email) {
      alert("Veuillez remplir tous les champs obligatoires")
      return
    }
    if (selectedTicket === "couple" && !customerInfo.partnerName) {
      alert("Veuillez renseigner le nom de votre partenaire pour le ticket couple")
      return
    }

    const selectedType = ticketTypes.find((t) => t.id === selectedTicket)
    const totalAmount = selectedType ? formatAmount(selectedType.price * quantity) : 0

    const ticketData = generateTicket({
      name: customerInfo.name,
      email: customerInfo.email,
      phone: customerInfo.phone,
      partnerName: customerInfo.partnerName,
      vipPreferences: customerInfo.vipPreferences,
      ticketType: selectedType?.name,
      eventName: "Quand Parakou Rap", // Nom de l'événement (à adapter selon le contexte)
      quantity: quantity,
      totalAmount: totalAmount,
      eventDate: new Date().toLocaleDateString("fr-FR"),
      transactionId: transactionData?.id,
    })

    await generateTicketPDF(ticketData)

    try {
      const emailResult = await sendTicket(ticketData)
      if (emailResult.success) {
        alert(
          `✅ Ticket généré avec succès !\n\nID du ticket: ${ticketData.id}\nTransaction: ${ticketData.transactionId}\n\nVotre ticket PDF a été téléchargé et envoyé par email à ${customerInfo.email}.`
        )
      } else {
        alert(
          `✅ Ticket PDF généré avec succès !\n\nID du ticket: ${ticketData.id}\nTransaction: ${ticketData.transactionId}\n\nVotre ticket PDF a été téléchargé. Note: L'envoi par email a échoué.`
        )
      }
    } catch (error) {
      console.error("Error sending ticket:", error)
      alert(
        `✅ Ticket PDF généré avec succès !\n\nID du ticket: ${ticketData.id}\nTransaction: ${ticketData.transactionId}\n\nVotre ticket PDF a été téléchargé. Note: L'envoi par email a échoué.`
      )
    }

    setCustomerInfo({
      name: "",
      email: "",
      phone: "",
      partnerName: "",
      vipPreferences: "",
    })
    setSelectedTicket("")
    setQuantity(1)
    setResetKey((prev) => prev + 1)
  }, [selectedTicket, quantity, customerInfo, generateTicket, formatAmount])

  const handlePayAndGenerate = useCallback(async () => {
    if (!selectedTicket || !customerInfo.name || !customerInfo.email) {
      alert("Veuillez remplir tous les champs obligatoires")
      return
    }
    if (selectedTicket === "couple" && !customerInfo.partnerName) {
      alert("Veuillez renseigner le nom de votre partenaire pour le ticket couple")
      return
    }
    // Pas d'appel à handlePayment ici, car FedaCheckoutButton gère le paiement
  }, [selectedTicket, customerInfo])

  useEffect(() => {
    console.log('État FedaPay :', { loading, error, success, transactionData })
    if (success) {
      handlePurchase(transactionData)
    }
    if (error) {
      alert(`Erreur lors du paiement : ${error}`)
    }
  }, [success, error, transactionData, handlePurchase])

  useEffect(() => {
    return () => {
      if (fedaPayContainerRef.current) {
        fedaPayContainerRef.current.remove()
        fedaPayContainerRef.current = null
      }
    }
  }, [])

  // SUPPRIMÉ : useEffect pour window.FedaPay.init, car remplacé par FedaCheckoutButton

  // AJOUT : Vérification de la clé publique
  if (!FEDAPAY_PUBLIC_KEY) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">Erreur : Clé publique FedaPay manquante. Configurez NEXT_PUBLIC_FEDAPAY_PUBLIC_KEY dans .env.local.</p>
      </div>
    );
  }

  return (
    <section id="billetterie" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100" key={resetKey}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Ticket className="h-8 w-8 text-red-600 mr-3 animate-pulse" />
            <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
              Billetterie
            </h2>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Choisissez votre expérience et vivez des moments inoubliables avec nos différents types de billets
          </p>
          <div className="flex items-center justify-center mt-8">
            <div className="h-1 w-12 sm:w-20 bg-gradient-to-r from-transparent to-red-600 animate-pulse"></div>
            <div className="h-3 w-3 bg-red-600 rounded-full mx-4 animate-bounce"></div>
            <div className="h-1 w-12 sm:w-20 bg-gradient-to-l from-transparent to-red-600 animate-pulse"></div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
            {ticketTypes.map((ticket) => (
              <div
                key={ticket.id}
                className={`${ticket.color} rounded-xl p-6 lg:p-8 border-2 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-rotate-1 relative overflow-hidden group cursor-pointer ${selectedTicket === ticket.id ? "ring-4 ring-red-500 ring-opacity-50 scale-105" : ""}`}
                onClick={() => setSelectedTicket(ticket.id)}
              >
                {ticket.popular && (
                  <div className="absolute -top-1 -right-1">
                    <div className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg animate-pulse">
                      POPULAIRE
                    </div>
                  </div>
                )}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 transform rotate-45 translate-x-8 -translate-y-8 opacity-10"></div>
                <div className="relative z-10">
                  <div className="text-center mb-6">
                    <div className={`mx-auto mb-4 p-4 rounded-full bg-gradient-to-r ${ticket.gradient} shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                      <ticket.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-black mb-2">{ticket.name}</h3>
                    {ticket.originalPrice && (
                      <div className="text-gray-500 line-through text-lg mb-1">{ticket.originalPrice} FCFA</div>
                    )}
                    <div className="text-3xl lg:text-4xl font-bold text-red-600 mb-2">{ticket.price} FCFA</div>
                    <p className="text-gray-600 text-sm">{ticket.description}</p>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {ticket.features.map((feature, idx) => (
                      <li key={idx} className="text-gray-700 flex items-start text-sm lg:text-base">
                        <Star className="h-4 w-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  {selectedTicket === ticket.id && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4 animate-fade-in">
                      <div className="text-red-800 font-medium text-sm flex items-center">
                        <Star className="h-4 w-4 mr-2" />
                        Ticket sélectionné
                      </div>
                    </div>
                  )}
                  {ticket.id === "vip" && (
                    <div className="mt-4 p-3 bg-gradient-to-r from-purple-500/10 to-violet-500/10 rounded-lg border border-purple-200">
                      <p className="text-xs text-purple-700 font-semibold text-center">✨ EXPÉRIENCE PREMIUM ✨</p>
                    </div>
                  )}
                  {ticket.id === "couple" && (
                    <div className="mt-4 p-3 bg-gradient-to-r from-pink-500/10 to-rose-500/10 rounded-lg border border-pink-200">
                      <p className="text-xs text-pink-700 font-semibold text-center">💕 PARFAIT POUR DEUX 💕</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {selectedTicket && (
            <div className="bg-white rounded-xl border-2 border-red-200 shadow-2xl overflow-hidden max-w-4xl mx-auto">
              <div className="bg-gradient-to-r from-red-600 to-red-700 p-6 text-white">
                <div className="flex items-center">
                  <CreditCard className="h-8 w-8 mr-3" />
                  <div>
                    <h3 className="text-2xl font-bold">Finaliser votre commande</h3>
                    <p className="text-red-100">{ticketTypes.find((t) => t.id === selectedTicket)?.name}</p>
                  </div>
                </div>
              </div>
              <div className="p-6 lg:p-8 space-y-8">
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-800">Erreur : {error}</p>
                    <Button onClick={reset} className="mt-2 bg-red-600 hover:bg-red-700 text-white">
                      Réessayer
                    </Button>
                  </div>
                )}
                {success && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p className="text-green-800">Paiement réussi ! ID: {transactionData?.id}</p>
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="quantity" className="text-gray-700 font-medium">Quantité</Label>
                    <Select value={quantity.toString()} onValueChange={(value) => setQuantity(Number.parseInt(value))}>
                      <SelectTrigger className="border-gray-300 text-white focus:border-red-500 focus:ring-2 focus:ring-red-500 focus:ring-opacity-20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="w-full text-black border border-red-200 rounded-md focus:border-primary focus:outline-none bg-red-50">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-gray-700 font-medium">Total</Label>
                    <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4">
                      <div className="text-3xl font-bold text-red-600">
                        {(ticketTypes.find((t) => t.id === selectedTicket)?.price || 0) * quantity} FCFA
                      </div>
                      <div className="text-sm text-gray-600">
                        {quantity} × {ticketTypes.find((t) => t.id === selectedTicket)?.price} FCFA
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-gray-700 font-medium">Nom complet *</Label>
                    <Input
                      id="name"
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                      placeholder="Votre nom complet"
                      className="border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-500 focus:ring-opacity-20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-700 font-medium">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                      placeholder="votre@email.com"
                      className="border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-500 focus:ring-opacity-20"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-gray-700 font-medium">Téléphone *</Label>
                  <Input
                    id="phone"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    placeholder="+229 XX XX XX XX XX"
                    className="border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-500 focus:ring-opacity-20"
                  />
                </div>
                {selectedTicket === "couple" && (
                  <div className="bg-pink-50 border border-pink-200 rounded-lg p-6">
                    <div className="space-y-2">
                      <Label htmlFor="partnerName" className="text-gray-700 font-medium">Nom du partenaire *</Label>
                      <Input
                        id="partnerName"
                        value={customerInfo.partnerName}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, partnerName: e.target.value })}
                        placeholder="Nom complet de votre partenaire"
                        className="border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-500 focus:ring-opacity-20"
                      />
                      <p className="text-xs text-gray-600 mt-1">
                        💕 Nécessaire pour l'attribution des places côte à côte
                      </p>
                    </div>
                  </div>
                )}
                {selectedTicket === "vip" && (
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                    <div className="space-y-2">
                      <Label htmlFor="vipPreferences" className="text-gray-700 font-medium">Préférences VIP (optionnel)</Label>
                      <Input
                        id="vipPreferences"
                        value={customerInfo.vipPreferences}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, vipPreferences: e.target.value })}
                        placeholder="Demandes spéciales, allergies, préférences de boissons..."
                        className="border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-500 focus:ring-opacity-20"
                      />
                      <p className="text-xs text-gray-600 mt-1">
                        👑 Notre équipe conciergerie prendra en compte vos préférences
                      </p>
                    </div>
                  </div>
                )}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <div className="flex items-start">
                    <Download className="h-6 w-6 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-blue-800 mb-2">📱 Ticket PDF téléchargeable</div>
                      <p className="text-sm text-blue-700 leading-relaxed">
                        Votre ticket sera généré au format PDF après le paiement et envoyé par email avec un code QR unique.
                      </p>
                    </div>
                  </div>
                </div>
                <ErrorBoundary onReset={() => setResetKey((prev) => prev + 1)}>
                  <FedaCheckoutButton
                    id="pay-button"
                    options={fedaPayOptions}
                    disabled={loading}
                    translate="no" // Protège contre Google Translate
                  >
                    {loading ? (
                      "Paiement en cours..."
                    ) : (
                      <div className="flex items-center justify-center">
                        <CreditCard className="h-6 w-6 mr-3" />
                        Payer et générer mon ticket PDF
                      </div>
                    )}
                  </FedaCheckoutButton>
                </ErrorBoundary>
              </div>
            </div>
          )}
          <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-4">🎫</div>
              <h4 className="font-bold text-black mb-2">Billet Électronique</h4>
              <p className="text-gray-600 text-sm">Recevez votre billet par email avec code QR unique</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="text-4xl mb-4">🔒</div>
              <h4 className="font-bold text-black mb-2">Paiement Sécurisé</h4>
              <p className="text-gray-600 text-sm">Transactions cryptées et protection des données</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 sm:col-span-2 lg:col-span-1">
              <div className="text-4xl mb-4">📱</div>
              <h4 className="font-bold text-black mb-2">Accès Mobile</h4>
              <p className="text-gray-600 text-sm">Présentez votre billet depuis votre smartphone</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}