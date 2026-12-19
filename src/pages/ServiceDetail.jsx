import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react'

const servicesDetails = {
  'consultation-nutritionnelle': {
    title: 'Consultation nutritionnelle',
    subtitle: 'Faites le point sur votre alimentation et découvrez les habitudes adaptées à vos besoins.',
    introduction: 'La consultation nutritionnelle est un moment d’échange qui permet de mieux comprendre vos habitudes alimentaires, votre mode de vie et vos objectifs.',
    benefits: [
      'Faire le point sur vos habitudes alimentaires.',
      'Identifier vos besoins et vos objectifs nutritionnels.',
      'Recevoir des conseils adaptés à votre situation.',
      'Obtenir des recommandations pratiques pour votre quotidien.',
    ],
    process: [
      'Un échange autour de vos habitudes et de vos attentes.',
      'Une analyse de vos besoins nutritionnels.',
      'Des conseils personnalisés et adaptés à votre mode de vie.',
    ],
  },

  'programmes-alimentaires': {
    title: 'Programmes alimentaires',
    subtitle: 'Des recommandations alimentaires organisées autour de vos besoins et de vos objectifs.',
    introduction: 'Je vous accompagne dans la mise en place d’un programme alimentaire adapté à votre situation, à vos préférences et à votre rythme de vie.',
    benefits: [
      'Structurer vos habitudes alimentaires.',
      'Mieux organiser vos repas au quotidien.',
      'Tenir compte de vos préférences alimentaires.',
      'Avancer progressivement vers vos objectifs.',
    ],
    process: [
      'Échange sur vos besoins et vos objectifs.',
      'Prise en compte de votre mode de vie et de vos préférences.',
      'Élaboration de recommandations alimentaires personnalisées.',
    ],
  },

  'suivi-nutritionnel': {
    title: 'Suivi nutritionnel personnalisé',
    subtitle: 'Un accompagnement régulier pour faire le point sur vos progrès et ajuster vos habitudes.',
    introduction: 'Le suivi nutritionnel permet de vous accompagner dans la durée, de faire le bilan de vos progrès et d’adapter les recommandations à l’évolution de vos besoins.',
    benefits: [
      'Faire régulièrement le point sur vos habitudes.',
      'Évaluer vos progrès.',
      'Identifier les difficultés rencontrées.',
      'Adapter les recommandations à votre évolution.',
    ],
    process: [
      'Définition de vos objectifs de départ.',
      'Échanges réguliers sur votre évolution.',
      'Ajustement des recommandations selon vos besoins.',
    ],
  },

  'nutrition-sportive': {
    title: 'Nutrition sportive',
    subtitle: 'Adaptez votre alimentation à votre activité physique et à vos objectifs sportifs.',
    introduction: 'L’alimentation joue un rôle important dans la pratique sportive. Un accompagnement nutritionnel peut vous aider à mieux organiser vos repas en fonction de votre activité.',
    benefits: [
      'Adapter votre alimentation à votre activité physique.',
      'Mieux organiser vos repas autour des entraînements.',
      'Tenir compte de vos objectifs sportifs.',
      'Développer des habitudes alimentaires adaptées à votre pratique.',
    ],
    process: [
      'Échange sur votre activité physique et vos objectifs.',
      'Évaluation de vos habitudes alimentaires.',
      'Recommandations adaptées à votre pratique sportive.',
    ],
  },

  'nutrition-femmes-enceintes': {
    title: 'Nutrition pour femmes enceintes',
    subtitle: 'Des conseils alimentaires adaptés aux besoins nutritionnels pendant la grossesse.',
    introduction: 'La grossesse s’accompagne de changements dans les besoins nutritionnels. Cet accompagnement vise à vous aider à adopter une alimentation variée et adaptée à cette période.',
    benefits: [
      'Mieux comprendre les besoins alimentaires pendant la grossesse.',
      'Diversifier votre alimentation.',
      'Adopter de bonnes habitudes alimentaires.',
      'Recevoir des conseils adaptés à votre situation.',
    ],
    process: [
      'Échange sur vos habitudes et vos besoins.',
      'Prise en compte de votre situation et des recommandations médicales.',
      'Conseils nutritionnels adaptés à cette période.',
    ],
  },

  'nutrition-enfants': {
    title: 'Nutrition pour enfants',
    subtitle: 'Accompagner les enfants vers une alimentation variée et équilibrée.',
    introduction: 'L’alimentation contribue au développement et à la croissance de l’enfant. L’accompagnement vise à favoriser de bonnes habitudes alimentaires adaptées à son âge.',
    benefits: [
      'Encourager la diversité alimentaire.',
      'Comprendre les besoins alimentaires selon l’âge.',
      'Accompagner progressivement les habitudes alimentaires.',
      'Sensibiliser les parents à l’équilibre alimentaire.',
    ],
    process: [
      'Échange avec les parents sur les habitudes de l’enfant.',
      'Identification des besoins et des difficultés.',
      'Conseils adaptés à l’âge et à la situation de l’enfant.',
    ],
  },

  'gestion-du-poids': {
    title: 'Gestion du poids',
    subtitle: 'Un accompagnement progressif vers un objectif de poids adapté à votre situation.',
    introduction: 'La gestion du poids repose sur des habitudes alimentaires équilibrées et durables. Je vous accompagne en tenant compte de vos besoins, de votre mode de vie et de vos objectifs.',
    benefits: [
      'Faire le point sur vos habitudes alimentaires.',
      'Définir des objectifs adaptés à votre situation.',
      'Adopter progressivement de meilleures habitudes.',
      'Construire un équilibre alimentaire durable.',
    ],
    process: [
      'Échange sur vos attentes et votre situation.',
      'Identification des habitudes à faire évoluer.',
      'Mise en place de recommandations personnalisées.',
    ],
  },

  'education-nutritionnelle': {
    title: 'Éducation nutritionnelle',
    subtitle: 'Mieux comprendre l’alimentation pour faire des choix éclairés au quotidien.',
    introduction: 'L’éducation nutritionnelle vous aide à mieux comprendre les aliments, les habitudes alimentaires et les principes d’une alimentation équilibrée.',
    benefits: [
      'Comprendre les bases de l’équilibre alimentaire.',
      'Apprendre à varier vos repas.',
      'Mieux organiser votre alimentation.',
      'Développer votre autonomie dans vos choix alimentaires.',
    ],
    process: [
      'Identification de vos besoins d’apprentissage.',
      'Explication des principes essentiels de nutrition.',
      'Conseils pratiques à appliquer au quotidien.',
    ],
  },
}


function ServiceDetail({ slug }) {
  const service = servicesDetails[slug]
  console.log('Slug reçu :', slug)
  console.log('Prestation trouvée :', service)

  if (!service) {
    return (
      <main className="min-h-screen bg-[#FAF9F5] flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-3xl font-semibold mb-4">Prestation introuvable</h1>
        <Link to="/" className="text-[#365B43] font-semibold">
          Retour à l'accueil
        </Link>
      </main>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#263C30]">
      <header className="border-b border-[#E8E8DD] bg-white">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <Link to="/" className="leading-tight">
            <span className="block text-2xl font-bold text-[#365B43]">
              NUTRIDIET
            </span>
            <span className="text-sm tracking-[0.25em] text-[#A17B50]">
              BY KIFA
            </span>
          </Link>

          <a href="/#prestations">
            Retour aux prestations
        </a>
        </div>
      </header>

      <main>
        <section className="bg-[#EEF1E9] px-6 py-20 md:py-28">
          <div className="max-w-5xl mx-auto">
            <a href="/#prestations" className="inline-flex items-center gap-2 text-[#54775B] mb-10">
                <ArrowLeft size={18} /> Toutes les prestations
            </a>

            <span className="block text-[#78916D] uppercase tracking-[0.2em] text-sm font-semibold mb-5">
              Nutridiet by Kifa
            </span>

            <h1 className="text-4xl md:text-6xl font-semibold leading-tight mb-7">
              {service.title}
            </h1>

            <p className="text-lg md:text-xl text-[#69776C] leading-relaxed max-w-3xl">
              {service.subtitle}
            </p>

            <a
              href="/#rendezvous"
              className="inline-flex items-center gap-3 mt-9 bg-[#365B43] text-white px-7 py-4 rounded-full font-medium hover:bg-[#294735] transition"
            >
              Demander un rendez-vous <ArrowRight size={18} />
            </a>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-semibold mb-6">
            En quoi consiste cette prestation ?
          </h2>

          <p className="text-[#69776C] leading-relaxed text-lg mb-14">
            {service.introduction}
          </p>

          <h2 className="text-3xl font-semibold mb-8">
            Ce que cet accompagnement vous apporte
          </h2>

          <div className="grid md:grid-cols-2 gap-5 mb-16">
            {service.benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-4 bg-white border border-[#ECEDE5] rounded-2xl p-5">
                <CheckCircle2 className="text-[#78916D] shrink-0" size={22} />
                <p className="text-[#69776C] leading-relaxed">{benefit}</p>
              </div>
            ))}
          </div>

          <h2 className="text-3xl font-semibold mb-8">
            Comment se déroule l'accompagnement ?
          </h2>

          <div className="space-y-5 mb-16">
            {service.process.map((step, index) => (
              <div key={index} className="flex items-start gap-5 bg-[#F0F1E9] rounded-2xl p-6">
                <span className="w-10 h-10 rounded-full bg-[#365B43] text-white flex items-center justify-center shrink-0 font-semibold">
                  {index + 1}
                </span>
                <p className="text-[#46594B] leading-relaxed pt-2">{step}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#365B43] text-white rounded-3xl p-8 md:p-12 text-center">
            <MessageCircle size={35} className="mx-auto mb-5 text-[#C8D6BD]" />

            <h2 className="text-3xl font-semibold mb-5">
              Prêt(e) à commencer ?
            </h2>

            <p className="text-[#E0E8DC] leading-relaxed max-w-2xl mx-auto mb-8">
              Échangeons sur vos besoins et voyons ensemble quel accompagnement peut vous convenir.
            </p>

            <a
              href={`https://wa.me/2290162635486?text=${encodeURIComponent(`Bonjour Nutridiet by Kifa, je souhaite avoir des informations sur la prestation : ${service.title}.`)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 bg-white text-[#365B43] px-7 py-4 rounded-full font-semibold hover:bg-[#EAF0E5] transition"
            >
              Contacter sur WhatsApp <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <footer className="bg-[#263C30] text-white py-8 px-6 text-center">
        <p className="font-semibold">NUTRIDIET BY KIFA</p>
        <p className="text-sm text-[#D5DED4] mt-2">
          © {new Date().getFullYear()} Nutridiet by Kifa. Tous droits réservés.
        </p>
      </footer>
    </div>
  )
}

export default ServiceDetail