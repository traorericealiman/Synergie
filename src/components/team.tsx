import { Mail } from 'lucide-react';

const equipe = [
  { nom: 'Traoré Rice-Aliman', email: 'traorericealiman@gmail.com ' },
  { nom: 'KOFFI Christ Poyah Ivann', email: 'christivann63@gmail.com' },
  { nom: 'YENDOUKOA NOEL', email: 'yendoukoa29@gmail.com' },
  { nom: 'Kakpo parfaite Rebecca', email: 'Kakpparfaite@gmail.com' },
  { nom: 'Touré Assita Soumeya', email: 'assitasoumeyat@gmail.com' },
  { nom: 'Diarrassouba Brahima', email: 'comptepersodiarra@gmail.com' },
  { nom: "Yao N'Guessan Lylda Rachelle", email: 'yaol3695@gmail.com' },
];

// Photos Unsplash stables et expressives
const PHOTOS = [
  '/aliman.png',
  '/poyah.png', 
  '/noel.jpeg',
  '/parfaite.png',
  '/soumeya.png',
  '/diarra.png',
  '/rachelle.png',
];

export default function ProjetPresentation() {
  return (
    <div className="bg-[#FDFBF7] min-h-screen selection:bg-orange-100 selection:text-orange-900">
      <section id="equipe" className="pt-0 pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="w-full h-[1px] bg-stone-200/60 mb-20" />

          {/* En-tête de section principal */}
          <div className="max-w-4xl mb-24 space-y-6">
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-stone-900 tracking-tight leading-[1.15]">
              Sept regards portés sur un{' '}
              <span className="italic font-medium text-orange-600 font-serif">idéal commun</span>.
            </h2>
            <p className="text-lg sm:text-xl text-stone-600 font-light leading-relaxed max-w-3xl">
              Nous sommes un groupe de 7 profils complémentaires, utilisant la technologie pour redéfinir le tourisme en Côte d'Ivoire.
            </p>
          </div>

          {/* Grille des membres de l'équipe */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16 items-start">
            {equipe.map((membre, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                {/* Conteneur image circulaire - Rendu immédiat en couleur */}
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden bg-stone-100 border border-stone-200/60 mb-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-transform duration-500 group-hover:scale-105">
                  <img
                    src={PHOTOS[i]}
                    alt={membre.nom}
                    className="w-full h-full object-cover contrast-[1.02] transition-all duration-500"
                  />
                </div>
                
                {/* Métadonnées du membre */}
                <div className="space-y-1 w-full px-2">
                  <h3 className="font-serif text-xl font-normal text-stone-900 group-hover:text-orange-600 transition-colors">
                    {membre.nom}
                  </h3>
                  <a
                    href={`mailto:${membre.email}`}
                    className="inline-flex items-center justify-center gap-1.5 pt-1.5 text-xs text-stone-400 font-mono hover:text-orange-600 transition-colors"
                  >
                    <Mail className="w-3 h-3 stroke-[1.5]" />
                    <span className="truncate max-w-[140px] sm:max-w-none">{membre.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}