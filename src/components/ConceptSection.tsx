import { Mic, ArrowRight, Sparkles, Compass } from 'lucide-react';

export function ConceptSection() {
  return (
    <section id="concept" className="pt-0 pb-32 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Ligne de séparation brute et minimaliste */}
        <div className="w-full h-[1px] bg-stone-200/60 mb-20" />

        {/* EN-TÊTE : Le manifeste au-dessus */}
        <div className="max-w-4xl mb-20 space-y-6">
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-stone-900 tracking-tight leading-[1.15]">
            Rapprocher les cultures sans aucune <span className="italic font-medium text-orange-600 font-serif">barrière.</span>
          </h2>
          <p className="text-lg sm:text-xl text-stone-600 font-light leading-relaxed max-w-3xl">
            Nous n'avons pas créé d'écrans complexes à remplir. L'application capture la parole brute et s'occupe du reste. Voici comment le lien se crée en trois mouvements spontanés.
          </p>
        </div>

        {/* LES CADRES : Alignés en bas sous forme de frise narrative */}
        <div className="grid lg:grid-cols-3 gap-8 relative items-stretch">
          
          {/* FLUX 1 : L'Atelier (La source) */}
          <div className="relative bg-white border border-stone-200/80 rounded-xl p-8 flex flex-col justify-between shadow-[0_4px_24px_rgba(0,0,0,0.01)] transition-all duration-300 hover:border-orange-200 group">
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <h3 className="font-serif text-2xl font-normal text-stone-900">La parole à la source</h3>
              </div>
              <p className="text-base text-stone-600 font-light leading-relaxed">
                Dans son atelier, l'artisan appuie sur un unique bouton. Il décrit son œuvre, son histoire ou son prix en <span className="text-stone-900 font-medium">Dioula</span>.
              </p>
            </div>

            {/* Bloc Interface Simulée Intégrée */}
            <div className="bg-stone-50 rounded-lg p-5 border border-stone-200/60 flex items-center gap-4 w-full mt-auto">
              <div className="w-11 h-11 rounded-full bg-orange-600 flex items-center justify-center text-white shrink-0 shadow-md shadow-orange-600/10">
                <Mic className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] text-stone-400 block font-medium uppercase tracking-wider mb-0.5">Audio entrant</span>
                <span className="text-sm font-serif text-stone-800 italic block truncate">"Enregistrement..."</span>
              </div>
            </div>

            {/* Flèche de jonction vers la carte suivante (visible uniquement sur grand écran) */}
            <div className="hidden lg:flex absolute top-1/2 -right-5 -translate-y-1/2 w-8 h-8 rounded-full bg-stone-100 border border-stone-200 items-center justify-center text-stone-400 z-10 shadow-sm">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* FLUX 2 : La Métamorphose (Le Connecteur Central) */}
          <div className="relative bg-gradient-to-b from-orange-50/40 to-orange-50/10 border border-orange-100 rounded-xl p-8 flex flex-col justify-between shadow-[0_12px_40px_rgba(234,88,12,0.02)] group">
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <h3 className="font-serif text-2xl font-normal text-stone-900">La traduction des nuances</h3>
              </div>
              <p className="text-base text-stone-600 font-light leading-relaxed">
                Notre modèle capture les expressions propres au terroir ivoirien. La voix locale est instantanément transcrite et transposée en français ou anglais, écrit et oral.
              </p>
            </div>

            {/* Animation visuelle de l'IA au travail */}
            <div className="bg-white rounded-lg p-5 border border-orange-200/60 space-y-3 w-full mt-auto shadow-sm">
              <div className="flex justify-between items-center text-[10px] text-orange-600 font-semibold tracking-wider uppercase">
                <span>Analyse sémantique</span>
              </div>
              <div className="space-y-2">
                <div className="h-2 w-full bg-orange-100 rounded animate-pulse" />
                <div className="h-2 w-4/5 bg-orange-100/60 rounded animate-pulse delay-75" />
                <div className="h-2 w-3/5 bg-orange-200 rounded animate-pulse delay-150" />
              </div>
            </div>

            {/* Flèche de jonction vers la carte suivante */}
            <div className="hidden lg:flex absolute top-1/2 -right-5 -translate-y-1/2 w-8 h-8 rounded-full bg-stone-100 border border-stone-200 items-center justify-center text-stone-400 z-10 shadow-sm">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* FLUX 3 : La Découverte (Le Voyageur) */}
          <div className="relative bg-white border border-stone-200/80 rounded-xl p-8 flex flex-col justify-between shadow-[0_4px_24px_rgba(0,0,0,0.01)] transition-all duration-300 hover:border-orange-200 group">
            <div className="flex items-center gap-3">
                <h3 className="font-serif text-2xl font-normal text-stone-900">L'immersion du voyageur</h3>
            </div>
            <div className="space-y-4 mb-8">
              <p className="text-base text-stone-600 font-light leading-relaxed">
                Notre intelligence artificielle transcrit et traduit instantanément l'offre de l'artisan. Elle fait correspondre les intentions et <span className="text-stone-900 font-medium">les met directement en contact sur l'application</span> pour lancer la discussion.
              </p>
            </div>

            {/* Écran voyageur simulé */}
            <div className="bg-stone-950 text-stone-100 rounded-lg p-5 space-y-3 w-full mt-auto shadow-lg">
              <div className="flex items-center gap-2 text-orange-400">
                <Compass className="w-4 h-4" />
                <span className="text-xs uppercase font-mono tracking-wider">Artisan trouvé</span>
              </div>
              <p className="text-base font-serif font-light text-stone-300 leading-tight">
                Mise en relation<br />
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}