import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Textarea } from "../ui/textarea"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-10 bg-background bg-gray-200">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Contactez-Nous</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Prêt à créer un événement inoubliable ? Parlons de votre projet !
          </p>
          <div className="flex items-center justify-center mt-8">
            <div className="h-1 w-12 sm:w-20 bg-gradient-to-r from-transparent to-red-600 animate-pulse"></div>
            <div className="h-3 w-3 bg-red-600 rounded-full mx-4 animate-bounce"></div>
            <div className="h-1 w-12 sm:w-20 bg-gradient-to-l from-transparent to-red-600 animate-pulse"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="grid grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8 mb-16">
            <Card className="border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">Téléphone</h3>
                    <a href="tel:22969903214">+229 01 69 90 32 14</a>
                    {/* <p className="text-foreground">+229 01 69 90 32 14</p> */}
                    <p className="text-sm text-foreground">24h/24h - 7j/7j</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">Email</h3>
                    <a href="mailto:laynoonethebeat@gmail.com" className="font-bold text-primary mb-1"> laynoonethebeat@gmail.com</a>
                    <p className="text-sm text-foreground">Réponse sous 24h</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">Adresse</h3>
                    <p className="text-foreground">Rue de la pharmacie du Campus</p>
                    <p className="text-foreground">RIE2 Parakou, BENIN</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-primary mb-1">Horaires</h3>
                    <p className="text-foreground">Lundi - Vendredi : 9h - 18h</p>
                    <p className="text-foreground">Weekend : Sur rendez-vous</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-6 h-80 text-center">
            <h3 className="text-xl font-bold text-primary mb-3">Urgence Événement ?</h3>
            <p className="text-muted-foreground mb-20">
              Pour les demandes urgentes ou les événements de dernière minute, contactez-nous directement.
            </p>
            <Button className="bg-secondary hover:bg-secondary/90 hover:text-yellow text-white ">
              <Phone className="mr-2 h-4 w-4" />
              <a href="https://wa.me/22969903214" className="text-white"> Message d'urgence</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
