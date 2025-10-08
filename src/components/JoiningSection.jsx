import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Textarea } from "../ui/textarea"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function JoiningSection() {
  return (
    <section id="joining" className="py-10 bg-background bg-gray-200">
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
          {/* Contact Form */}
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl text-primary">Demande de Devis</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Prénom *</label>
                    <Input placeholder="Votre prénom" className="border-primary/20 focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Nom *</label>
                    <Input placeholder="Votre nom" className="border-primary/20 focus:border-primary" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email *</label>
                  <Input
                    type="email"
                    placeholder="votre@email.com"
                    className="border-primary/20 focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Téléphone</label>
                  <Input placeholder="Votre numéro de téléphone" className="border-primary/20 focus:border-primary" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Type d'événement *</label>
                  <select className="w-full p-3 border border-primary/20 rounded-md focus:border-primary focus:outline-none bg-background">
                    <option value="">Sélectionnez un type</option>
                    {/* <option value="personnel">Événement personnel</option> */}
                    <option value="artiste">Événement d'artiste</option>
                    <option value="corporate">Événement corporate</option>
                    <option value="festival">Festival / Grand événement</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Décrivez votre projet *</label>
                  <Textarea
                    placeholder="Parlez-nous de votre événement : date, lieu, nombre d'invités, style musical..."
                    className="border-primary/20 focus:border-primary min-h-[120px]"
                  />
                </div>

                <Button className="w-full bg-secondary hover:bg-secondary/90 text-white py-3">
                  Envoyer ma demande
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
