import { useState, useEffect } from 'react';
import { ArrowUpRight, Mic, Square, Languages } from 'lucide-react';

interface HeroProps {
  onScrollToForm: () => void;
}

export function Hero({ onScrollToForm }: HeroProps) {
  // L'onde est animée par défaut dès le chargement de la page
  const [waveHeights, setWaveHeights] = useState([30, 65, 40, 95, 20, 55, 85, 35, 75, 50, 25, 60, 30, 45, 20]);

  useEffect(() => {
    // Animation organique en boucle infinie pour simuler la voix qui joue d'entrée
    const interval = setInterval(() => {
      setWaveHeights(prev => prev.map(() => Math.floor(Math.random() * 75) + 25));
    }, 120);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#FDFBF7]">
      <div className="absolute inset-0 opacity-[0.015] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-orange-200/10 rounded-full blur-[100px] -z-10" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Content */}
          <div className="lg:col-span-7 text-left space-y-8 max-w-2xl mx-auto lg:mx-0">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-stone-900 leading-[1.12] tracking-tight">
              Le pont numérique entre <br />
              <span className="italic font-medium text-orange-600 font-serif">les artisans</span>{' '}
              et les voyageurs.
            </h1>

            <p className="text-base sm:text-lg text-stone-600 font-light leading-relaxed max-w-xl">
              Une immersion brute qui efface les barrières de la langue. 
              Les artisans racontent leur histoire vocalement dans leur langue locale, 
              les voyageurs découvrent la vérité de leur art.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={onScrollToForm}
                className="group bg-orange-600 hover:bg-orange-700 text-white px-8 py-3.5 rounded-lg font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-sm shadow-orange-600/10"
              >
                Devenir testeur beta
                <ArrowUpRight className="w-4 h-4 opacity-80 group-hover:opacity-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              
              <a
                href="#concept"
                className="bg-transparent hover:bg-stone-100 text-stone-800 px-8 py-3.5 rounded-lg font-medium text-sm transition-all duration-200 border border-stone-300 text-center"
              >
                Découvrir le projet
              </a>
            </div>
          </div>

          {/* Right Visual (Carte inclinée avec audio autonome) */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0 flex justify-center perspective-[1000px]">
            
            {/* Cadre Principal incliné (rotate-2) se remet droit au survol */}
            <div className="relative z-10 bg-white rounded-lg shadow-[0_24px_60px_rgba(0,0,0,0.03)] hover:shadow-[0_32px_64px_rgba(234,88,12,0.06)] p-4 w-full max-w-sm border border-stone-200/60 transform rotate-2 hover:rotate-0 transition-all duration-500 hover:-translate-y-1">
              
              <div className="relative rounded-md overflow-hidden mb-5 aspect-[4/3] group">
                <img
                  src="/image_1.jpeg"
                  alt="Artisanat ivoirien"
                  className="w-full h-full object-cover filter contrast-[1.02] group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute bottom-3 left-3 bg-stone-900/90 backdrop-blur-sm px-2.5 py-1 rounded text-[10px] font-medium tracking-widest text-white uppercase">
                  Côte d'Ivoire
                </div>
              </div>

              {/* Player Audio Actif en continu */}
              <div className="space-y-4 px-1">
                <div className="flex items-center gap-4">
                  {/* Bouton micro stylisé "en train d'émettre" */}
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-orange-600 text-white shadow-lg shadow-orange-600/20 shrink-0 relative">
                    <Mic className="w-4 h-4" />
                    {/* Pulsation lumineuse en tâche de fond */}
                    <span className="absolute inset-0 rounded-full bg-orange-600/30 animate-ping pointer-events-none scale-110" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-600 animate-pulse" />
                        <p className="text-xs font-medium text-stone-800 tracking-tight">Parole d'artisan</p>
                      </div>
                      <span className="text-[10px] text-orange-700 font-medium bg-orange-50 px-2 py-0.5 rounded-sm">Dioula</span>
                    </div>
                    
                    {/* Onde Audio en mouvement perpétuel */}
                    <div className="flex items-center gap-[3px] h-4 pt-1">
                      {waveHeights.map((height, i) => (
                        <span 
                          key={i} 
                          className="flex-1 rounded-full h-full bg-orange-500 transition-all duration-150 ease-out" 
                          style={{ height: `${height}%` }} 
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bloc de Traduction mis en valeur */}
                <div className="rounded-md p-3.5 border bg-orange-50/40 border-orange-100/70 shadow-[inset_0_1px_2px_rgba(234,88,12,0.02)]">
                  <p className="text-xs italic leading-relaxed text-stone-900 font-normal">
                    "Je vends des bijoux traditionnels, j'en ai actuellement en stock..."
                  </p>
                </div>
              </div>
            </div>

            {/* Micro-indicateur technique discret - qui suit l'inclinaison de façon décalée */}
            <div className="absolute -bottom-4 -left-4 z-20 bg-white rounded-md shadow-sm border border-stone-200 p-3 flex items-center gap-3 invisible sm:flex transform -rotate-1 transition-transform duration-500">
              <Languages className="w-4 h-4 text-stone-400 shrink-0" />
              <div className="text-[11px] text-stone-600 leading-tight">
                Traduction <span className="font-medium text-stone-900">+12 langues locales</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}