import { useState } from 'react';
import { Mic, Camera, Languages, Users, Play } from 'lucide-react';

const argumentsProjet = [
  { icon: Mic, title: 'Inclusion Vocale', desc: "L'artisan parle sa langue locale sans barrière." },
  { icon: Camera, title: 'Capture Instantanée', desc: 'Une simple photo suffit pour présenter l\'œuvre.' },
  { icon: Languages, title: 'Intelligence Culturelle', desc: 'L\'IA traduit fidèlement le sens et l\'histoire.' },
  { icon: Users, title: 'Lien', desc: "Mise en relation de l'artisan et du voyageur." },
];

export function FeaturesSection() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <section id="features" className="pt-0 pb-32 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Ligne fine de séparation brute */}
        <div className="w-full h-[1px] bg-stone-200/60 mb-24" />

        {/* Grille principale : Titre et Arguments avec tailles de police harmonisées */}
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-20 items-start mb-20">
          
          {/* L'appel à l'action visuel (Gauche) */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-serif text-4xl sm:text-5xl font-normal text-stone-900 tracking-tight leading-[1.15]">
              Notre solution <br />
              <span className="italic font-medium text-orange-600 font-serif">en vidéo</span>.
            </h2>
            <p className="text-base sm:text-lg text-stone-600 font-light leading-relaxed">
              Découvrez en images comment l'application rapproche les cultures.
            </p>
          </div>

          {/* Les micro-arguments stylisés (Droite) - Tailles de texte augmentées */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-x-10 gap-y-8 border-l border-stone-200/80 pl-8 lg:pl-12">
            {argumentsProjet.map((item, i) => (
              <div key={i} className="space-y-2 group">
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-orange-600 stroke-[1.5]" />
                  <h4 className="font-serif text-xl font-normal text-stone-900">{item.title}</h4>
                </div>
                <p className="text-base text-stone-500 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* LE LECTEUR VIDÉO : Grand format style Cinéma / Galerie */}
        <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-stone-900 shadow-[0_24px_60px_rgba(0,0,0,0.06)] group border border-stone-200/20">
          
          {!isVideoPlaying ? (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center transition-all duration-500">
              {/* Image de fond immersive */}
              <img
                src="https://images.pexels.com/photos/2113855/pexels-photo-2113855.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Miniature présentation projet"
                className="absolute inset-0 w-full h-full object-cover opacity-60 filter contrast-[1.05] group-hover:scale-[1.01] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/50 via-stone-950/20 to-transparent" />

              {/* Grand Bouton Play Épuré */}
              <button
                onClick={() => setIsVideoPlaying(true)}
                className="relative z-20 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white text-stone-950 flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-orange-600 hover:text-white group/btn"
              >
                <Play className="w-6 sm:w-8 h-6 sm:h-8 fill-current translate-x-[2px] transition-transform duration-300 group-hover/btn:scale-110" />
                <span className="absolute inset-0 rounded-full bg-white/30 animate-ping pointer-events-none scale-110" />
              </button>
              
              <span className="relative z-20 mt-5 text-xs font-mono tracking-widest text-white uppercase opacity-90 pointer-events-none">
                Lancer la présentation (2:15)
              </span>
            </div>
          ) : (
            <div className="absolute inset-0 z-10 w-full h-full bg-black">
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
                title="Présentation du Projet"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <button 
                onClick={() => setIsVideoPlaying(false)}
                className="absolute top-5 right-5 z-30 bg-stone-900/90 backdrop-blur-sm text-white text-xs px-4 py-2 rounded font-mono hover:bg-orange-600 transition-colors"
              >
                Quitter la vidéo
              </button>
            </div>
          )}

          <div className="absolute inset-0 border border-white/10 pointer-events-none z-20" />
        </div>

      </div>
    </section>
  );
}