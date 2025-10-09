import { Music, Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="app text-primary py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div>
              <a href="/" className="flex items-center space-x-2">
                <div className="bg-primary p-2 rounded-lg h-15 w-15">
                  <img src="./Laynoprodlogo.jpg" alt="" />
                </div>
                <span className="text-2xl font-bold text-white">LaynoProd</span>
              </a>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Créateurs d'événements musicaux inoubliables depuis plus de 05 ans. De l'intime au grandiose, nous donnons vie à vos projets avec passion et expertise.
            </p>
            <div className="flex space-x-4 text-gray-400">
              <a href="#" className="bg-primary/10 p-2 rounded-lg hover:bg-primary/20 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-primary/10 p-2 rounded-lg hover:bg-primary/20 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-primary/10 p-2 rounded-lg hover:bg-primary/20 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="bg-primary/10 p-2 rounded-lg hover:bg-primary/20 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Nos Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#evenements" className="hover:text-primary transition-colors">
                  Événements personnels
                </a>
              </li>
              <li>
                <a href="#evenements" className="hover:text-primary transition-colors">
                  Concerts d'artistes
                </a>
              </li>
              <li>
                <a href="#grands-evenements" className="hover:text-primary transition-colors">
                  Festivals
                </a>
              </li>
              <li>
                <a href="#grands-evenements" className="hover:text-primary transition-colors">
                  Événements corporate
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Production technique
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-white">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="tel:229 01 95 07 88 74">+229 01 95 07 88 74</a>
              </li>
              <li>
                <a href="mailto:laynoonethebeat@gmail.com"  className="font-bold text-primary mb-1"> laynoonethebeat@gmail.com</a>
              </li>
              <li>Von avant la pharmacie du campus</li>
              <li>Banikanni Parakou, Bénin</li>
              </ul>
          </div>
        </div>

        <div className="text-purple border-t border-white mt-8 pt-8 flex flex-col md:flex-row justify-center items-center">
          <p className="text-sm">© 2025 LaynoProd. Tous droits réservés.</p>
          {/* <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary text-sm transition-colors">
              Mentions légales
            </a>
            <a href="#" className="hover:text-primary text-sm transition-colors">
              Politique de confidentialité
            </a>
            <a href="#" className="hover:text-primary text-sm transition-colors">
              CGV
            </a>
          </div> */}
        </div>
      </div>
    </footer>
  )
}
