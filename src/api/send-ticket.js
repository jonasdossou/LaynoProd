export async function sendTicket(ticketData) {
  try {
    console.log("[v0] API: Received ticket data for email:", ticketData.email)

    const emailHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Votre Ticket - Événement Musical</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #E30613, #e30615d3); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .ticket-info { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #10b981; }
          .qr-code { background: #e8f5e8; padding: 15px; border-radius: 8px; margin: 20px 0; }
          .qr-text { font-family: monospace; background: white; padding: 10px; border-radius: 5px; word-break: break-all; }
          .footer { text-align: center; margin-top: 30px; color: #666; }
          .highlight { color: #10b981; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎫 Votre Ticket est Prêt !</h1>
            <p>Événement Musical Exclusif</p>
          </div>
          
          <div class="content">
            <p>Bonjour <strong>${ticketData.name}</strong>,</p>
            <p>Merci pour votre achat ! Voici les détails de votre ticket :</p>
            
            <div class="ticket-info">
              <h3>📋 Détails du Ticket</h3>
              <p><strong>ID Ticket:</strong> <span class="highlight">${ticketData.id}</span></p>
              <p><strong>Type:</strong> ${ticketData.ticketType}</p>
              <p><strong>Quantité:</strong> ${ticketData.quantity}</p>
              <p><strong>Prix Total:</strong> <span class="highlight">${ticketData.totalAmount}€</span></p>
              <p><strong>Date de l'événement:</strong> ${ticketData.eventDate}</p>
              ${ticketData.partnerName ? `<p><strong>Partenaire:</strong> ${ticketData.partnerName}</p>` : ""}
              ${ticketData.vipPreferences ? `<p><strong>Préférences VIP:</strong> ${ticketData.vipPreferences}</p>` : ""}
            </div>
            
            <div class="qr-code">
              <h4>🔒 Code QR de Sécurité</h4>
              <div class="qr-text">${ticketData.qrCode}</div>
              <p><em>Présentez ce code à l'entrée de l'événement</em></p>
            </div>
            
            <div style="background: #fef3c7; padding: 15px; border-radius: 8px; border-left: 4px solid #f59e0b;">
              <h4>📱 Instructions Importantes</h4>
              <ul>
                <li>Conservez ce ticket sur votre téléphone ou imprimez-le</li>
                <li>Arrivez 30 minutes avant le début de l'événement</li>
                <li>Une pièce d'identité sera demandée à l'entrée</li>
                <li>Ce ticket est nominatif et non transférable</li>
              </ul>
            </div>
            
            <div class="footer">
              <p>À bientôt pour cet événement exceptionnel ! 🎵</p>
              <p><small>En cas de problème, contactez-nous à support@evenement-musical.com</small></p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `

    console.log("[v0] API: Email content prepared for:", ticketData.email)
    console.log("[v0] API: Ticket ID:", ticketData.id)

    // Simulation d'envoi d'email (en production, utilisez un service comme Resend, SendGrid, etc.)
    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log("[v0] API: Email successfully sent to:", ticketData.email)

    return {
      success: true,
      message: "Ticket envoyé par email avec succès",
      ticketId: ticketData.id,
    }
  } catch (error) {
    console.error("[v0] API: Error sending email:", error)
    return {
      success: false,
      message: "Erreur lors de l'envoi du ticket",
    }
  }
}
