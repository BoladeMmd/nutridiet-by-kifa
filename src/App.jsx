
import { useState, useEffect } from 'react'
import kifa from './assets/kifa.png'
import { Routes, Route } from 'react-router-dom'
import ServiceDetail from './pages/ServiceDetail.jsx'
import {
  Menu, X, ArrowRight, CheckCircle2, HeartPulse,
  Salad, Dumbbell, Baby, CalendarDays,
  MessageCircle, Leaf, ChevronRight, Sparkles, BookOpen
} from 'lucide-react'

const services = [
  {
    icon: Salad,
    slug: 'consultation-nutritionnelle',
    title: 'Consultation nutritionnelle',
    description: 'Faites le point sur vos habitudes alimentaires et bénéficiez de conseils adaptés à vos besoins.',
  },
  {
    icon: Leaf,
    slug: 'programmes-alimentaires',
    title: 'Programmes alimentaires',
    description: 'Des programmes alimentaires personnalisés pour atteindre vos objectifs nutritionnels.',
  },
  {
    icon: HeartPulse,
    slug: 'suivi-nutritionnel',
    title: 'Suivi nutritionnel',
    description: 'Un accompagnement régulier pour progresser durablement et maintenir votre motivation.',
  },
  {
    icon: Dumbbell,
    slug: 'nutrition-sportive',
    title: 'Nutrition sportive',
    description: 'Adaptez votre alimentation à votre activité physique et à vos objectifs sportifs.',
  },
  {
  icon: Baby,
  slug: 'nutrition-femmes-enceintes',
  title: 'Nutrition pour femmes enceintes',
  description: 'Un accompagnement nutritionnel adapté aux besoins de la femme pendant la grossesse.',
  },
  {
    icon: Baby,
    slug: 'nutrition-enfants',
    title: 'Nutrition pour enfants',
    description: 'Des conseils nutritionnels adaptés à la croissance et aux besoins alimentaires des enfants.',
  },
  {
    icon: BookOpen,
    slug: 'education-nutritionnelle',
    title: 'Éducation nutritionnelle',
    description: 'Des conseils pratiques pour adopter de bonnes habitudes alimentaires au quotidien.',
  },
  {
    icon: Sparkles,
    slug: 'gestion-du-poids',
    title: 'Gestion du poids',
    description: 'Un accompagnement personnalisé vers un objectif de poids adapté à votre situation.',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    if (window.location.hash === '#rendezvous') {
      const timer = setTimeout(() => {
        document.getElementById('rendezvous')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }, 300)

      return () => clearTimeout(timer)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const handleAppointment = (event) => {
  event.preventDefault()

  const formData = new FormData(event.target)

  const message = `
  Bonjour Nutridiet by Kifa,

  Je souhaite prendre un rendez-vous.

  Nom : ${formData.get('nom')}
  Email : ${formData.get('email')}
  Téléphone : ${formData.get('telephone')}
  Prestation : ${formData.get('prestation')}
  Consultation : ${formData.get('consultation')}
  Date souhaitée : ${formData.get('date')}
  Message : ${formData.get('message')}

  Merci.
  `

    const whatsappUrl = `https://wa.me/2290196815653?text=${encodeURIComponent(message)}`

    window.open(whatsappUrl, '_blank')
  }

    if (window.location.pathname.startsWith('/prestations/')) {
      const slug = window.location.pathname.split('/').pop()
      return <ServiceDetail slug={slug} />
    }

    return (
      <div className="min-h-screen bg-[#FAF9F5] text-[#263C30]">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 bg-[#FAF9F5]/95 backdrop-blur-md border-b border-[#E8E8DD]">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#accueil" onClick={closeMenu} className="leading-tight">
            <span className="block text-2xl font-bold tracking-wide text-[#365B43]">
              NUTRIDIET
            </span>
            <span className="text-sm tracking-[0.25em] text-[#A17B50]">
              BY KIFA
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#accueil" className="hover:text-[#8A9C76]">Accueil</a>
            <a href="#apropos" className="hover:text-[#8A9C76]">À propos</a>
            <a href="#prestations" className="hover:text-[#8A9C76]">Prestations</a>
            <a href="#contact" className="hover:text-[#8A9C76]">Contact</a>
          </div>

          <a
            href="#rendezvous"
            onClick={() => setMenuOpen(false)}
            className="hidden md:flex items-center gap-2 bg-[#365B43] text-white px-5 py-3 rounded-full text-sm hover:bg-[#294735] transition"
          >
            Prendre rendez-vous <ArrowRight size={16} />
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2"
            aria-label="Ouvrir le menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-5 flex flex-col gap-5">
            <a href="#accueil" onClick={closeMenu}>Accueil</a>
            <a href="#apropos" onClick={closeMenu}>À propos</a>
            <a href="#prestations" onClick={closeMenu}>Prestations</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a href="#rendezvous" onClick={closeMenu} className="bg-[#365B43] text-white p-3 rounded-full text-center">
              Prendre rendez-vous
            </a>
          </div>
        )}
      </header>

      {/* HERO */}
      
      <section id="accueil" className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 text-sm font-medium text-[#78916D] bg-[#EAF0E5] px-4 py-2 rounded-full mb-7">
            <Leaf size={16} /> Nutrition • Équilibre • Bien-être
          </span>

          <h1 className="text-4xl md:text-6xl font-semibold leading-tight tracking-tight mb-7">
            Retrouvez l'équilibre grâce à une
            <span className="text-[#78916D]"> alimentation adaptée.</span>
          </h1>

          <p className="text-lg text-[#69776C] leading-relaxed mb-9 max-w-xl">
            Je suis nutritionniste-diététicienne et je vous accompagne
            vers de meilleures habitudes alimentaires grâce à des
            conseils personnalisés, adaptés à vos besoins et à vos
            objectifs de bien-être.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#rendezvous" className="inline-flex items-center gap-3 bg-[#365B43] text-white px-7 py-4 rounded-full font-medium hover:bg-[#294735] transition">
              Prendre rendez-vous <ArrowRight size={18} />
            </a>

            <a href="#prestations" className="inline-flex items-center gap-2 border border-[#365B43] px-7 py-4 rounded-full font-medium hover:bg-[#EEF1E9] transition">
              Découvrir mes prestations
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-5 text-sm text-[#69776C]">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} /> Accompagnement personnalisé
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} /> Consultations en ligne et en présentiel
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-[#E8EBDD] rounded-[40px] rotate-3"></div>

          <img
            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1000&q=85"
            alt="Alimentation saine et équilibrée"
            className="relative w-full h-[420px] md:h-[550px] object-cover rounded-[32px] shadow-xl"
          />

          <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur p-5 rounded-2xl shadow-lg">
            <p className="text-sm text-[#78916D] font-medium mb-1">
              NUTRIDIET BY KIFA
            </p>
            <p className="text-lg font-semibold">
              Mangez mieux. Vivez mieux.
            </p>
          </div>
        </div>
      </section>


      {/* INTRODUCTION */}
      
      <section id="apropos" className="bg-[#F0F1E9] py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <img
              src={kifa}
              alt="Kifa, nutritionniste-diététicienne"
              className="w-full h-[500px] object-contain rounded-3xl"
            />
          </div>

          <div>
            <span className="text-[#78916D] uppercase tracking-[0.2em] text-sm font-semibold">
              À propos de moi
            </span>

            <h2 className="text-3xl md:text-4xl font-semibold mt-4 mb-6 leading-tight">
              Une approche humaine et personnalisée de la nutrition.
            </h2>

            <p className="text-[#69776C] leading-relaxed mb-5">
              Nutritionniste-diététicienne avec plusieurs années d'expérience
              dans le suivi et l'accompagnement nutritionnel, j'accompagne
              chaque personne dans l'adoption de meilleures habitudes
              alimentaires grâce à des conseils adaptés à ses besoins,
              à son mode de vie et à ses objectifs.
            </p>

            <p className="text-[#69776C] leading-relaxed mb-5">
              Ma vision de la nutrition repose sur l'équilibre, l'écoute
              et le bien-être. Je crois qu'une alimentation saine ne doit
              pas être synonyme de privation, mais plutôt de plaisir,
              de diversité et de bonnes habitudes au quotidien.
            </p>

            <p className="text-[#69776C] leading-relaxed mb-5">
              Ma mission est de vous aider à mieux comprendre votre
              alimentation, à atteindre vos objectifs nutritionnels
              et à construire un équilibre alimentaire durable.
            </p>

            <p className="text-[#69776C] leading-relaxed mb-8">
              À travers Nutridiet by Kifa, je vous propose un
              accompagnement personnalisé, bienveillant et adapté
              à chaque étape de votre vie.
            </p>

            <a href="#rendezvous" className="inline-flex items-center gap-2 text-[#365B43] font-semibold">
              Prendre rendez-vous <ChevronRight size={18} />
            </a>
          </div>
        </div>
      </section>


      {/* SERVICES */}
      
      <section id="prestations" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[#78916D] uppercase tracking-[0.2em] text-sm font-semibold">
            Mes prestations
          </span>

          <h2 className="text-3xl md:text-5xl font-semibold mt-4 mb-5">
            Un accompagnement adapté à vos besoins
          </h2>

          <p className="text-[#69776C] leading-relaxed">
            Chaque personne est unique. Je vous propose différents
            accompagnements nutritionnels pour répondre à vos besoins,
            à votre mode de vie et à vos objectifs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <div
                key={index}
                className="bg-white border border-[#ECEDE5] p-8 rounded-3xl hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >
                <div className="w-14 h-14 bg-[#EAF0E5] text-[#54775B] rounded-2xl flex items-center justify-center mb-6">
                  <Icon size={27} />
                </div>

                <h3 className="text-xl font-semibold mb-4">
                  {service.title}
                </h3>

                <p className="text-[#69776C] leading-relaxed text-sm mb-6">
                  {service.description}
                </p>

                <a
                  href={`/prestations/${service.slug}`}
                  className="inline-flex items-center gap-2 text-[#54775B] font-semibold text-sm hover:gap-3 transition-all"
                >
                  En savoir plus <ArrowRight size={16} />
                </a>
              </div>
            )
          })}
        </div>
      </section>


      {/* RENDEZ-VOUS */}
      <section id="appel-rendezvous" className="bg-[#365B43] text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <CalendarDays size={42} className="mx-auto mb-6 text-[#C8D6BD]" />
          <span className="text-[#D3DFC9] uppercase tracking-[0.2em] text-sm">
            Votre bien-être commence ici
          </span>
          <h2 className="text-3xl md:text-5xl font-semibold mt-5 mb-6">
            Prêt(e) à prendre soin de votre alimentation ?
          </h2>
          <p className="text-[#E0E8DC] max-w-2xl mx-auto leading-relaxed mb-9">
            Prenez contact avec Kifa pour discuter de vos besoins
            et découvrir la formule d'accompagnement qui vous convient.
          </p>
          <a href="#contact" className="inline-flex items-center gap-3 bg-white text-[#365B43] px-8 py-4 rounded-full font-semibold hover:bg-[#EAF0E5] transition">
            Demander une consultation <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* CONTACT */}

<section id="rendezvous" className="py-20 px-6 bg-[#EEF1E9]">
  <div className="max-w-3xl mx-auto">
    <div className="text-center mb-10">
      <span className="text-[#78916D] uppercase tracking-[0.2em] text-sm font-semibold">
        Rendez-vous
      </span>
      <h2 className="text-3xl md:text-4xl font-semibold mt-4 mb-5">
        Prenons soin de votre alimentation
      </h2>
      <p className="text-[#69776C]">
        Remplissez ce formulaire pour envoyer votre demande directement sur WhatsApp.
      </p>
    </div>

    <form onSubmit={handleAppointment} className="bg-white p-7 md:p-10 rounded-3xl shadow-sm space-y-5">
      <div>
        <label className="block text-sm font-medium mb-2">Nom et prénom *</label>
        <input name="nom" required className="w-full border border-gray-200 rounded-xl p-3" placeholder="Votre nom complet" />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium mb-2">Adresse e-mail *</label>
          <input name="email" type="email" required className="w-full border border-gray-200 rounded-xl p-3" placeholder="exemple@email.com" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Téléphone *</label>
          <input name="telephone" type="tel" required className="w-full border border-gray-200 rounded-xl p-3" placeholder="Votre numéro" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Prestation souhaitée *</label>
        <select name="prestation" required className="w-full border border-gray-200 rounded-xl p-3 bg-white">
          <option value="">Choisissez une prestation</option>
          <option>Consultation nutritionnelle</option>
          <option>Programmes alimentaires</option>
          <option>Suivi nutritionnel</option>
          <option>Nutrition sportive</option>
          <option>Nutrition pour femmes enceintes</option>
          <option>Nutrition pour enfants</option>
          <option>Gestion du poids</option>
          <option>Éducation nutritionnelle</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Type de consultation *</label>
        <select name="consultation" required className="w-full border border-gray-200 rounded-xl p-3 bg-white">
          <option value="">Choisissez le mode</option>
          <option>En ligne</option>
          <option>En présentiel</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Date souhaitée *</label>
       <input
          name="date"
          type="date"
          min={new Date().toISOString().split('T')[0]}
          required
          className="w-full border border-gray-200 rounded-xl p-3"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Message complémentaire</label>
        <textarea name="message" rows="4" className="w-full border border-gray-200 rounded-xl p-3" placeholder="Précisez votre demande (facultatif)"></textarea>
      </div>

      <button type="submit" className="w-full bg-[#365B43] text-white py-4 rounded-full hover:bg-[#294735] transition font-medium">
        Envoyer ma demande sur WhatsApp
      </button>

      <p className="text-xs text-gray-500 text-center">
        Votre demande sera transmise à Nutridiet by Kifa via WhatsApp. Le rendez-vous ne sera confirmé qu'après échange.
      </p>
    </form>
  </div>
</section>

      <section id="contact" className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-[#78916D] uppercase tracking-[0.2em] text-sm font-semibold">
            Contact
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold mt-4 mb-5">
            Échangeons ensemble
          </h2>
          <p className="text-[#69776C] max-w-xl mx-auto mb-9">
            Vous souhaitez en savoir plus sur nos prestations ?
            Contactez Nutridiet by Kifa.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://wa.me/2290196815653" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 bg-[#365B43] text-white px-7 py-4 rounded-full hover:bg-[#294735] transition">
              <MessageCircle size={19} /> Contacter sur WhatsApp
            </a>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=mamadoukiria2@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-[#365B43] px-7 py-4 rounded-full hover:bg-[#EEF1E9] transition"
            >
              Nous écrire <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#263C30] text-white py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-2xl font-bold tracking-wide">NUTRIDIET</p>
            <p className="text-[#C4B18E] tracking-[0.25em] text-sm">BY KIFA</p>
          </div>
          <p className="text-sm text-[#D5DED4] text-center">
            © {new Date().getFullYear()} Nutridiet by Kifa. Tous droits réservés.
          </p>
          <a href="#accueil" className="text-sm text-[#D5DED4] hover:text-white">
            Retour en haut ↑
          </a>
        </div>
      </footer>
    </div>
  )
}

export default App
