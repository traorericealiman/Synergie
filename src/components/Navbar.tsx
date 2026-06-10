import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const BETA_FORM_URL = 'https://forms.gle/3vFfyiYASARSuczt6';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-sand-50/90 backdrop-blur-md border-b border-sand-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <div className="w-50 h-14 rounded-xl overflow-hidden flex items-center justify-center">
              <img
                src="/logo.png"
                alt="Logo Zassa"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#concept" className="text-sand-600 hover:text-primary-600 transition-colors">Le Concept</a>
            <a href="#features" className="text-sand-600 hover:text-primary-600 transition-colors">Démonstration</a>
            <a
              href={BETA_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-500 hover:bg-primary-600 text-white px-5 py-2.5 rounded-full font-medium transition-all hover:scale-105 shadow-lg shadow-primary-500/25"
            >
              Devenir Testeur
            </a>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-sand-50 border-t border-sand-200 px-4 py-4 space-y-3">
          <a href="#concept" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sand-600">Le Concept</a>
          <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sand-600">Démonstration</a>
          <a
            href={BETA_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center bg-primary-500 text-white px-5 py-2.5 rounded-full font-medium"
          >
            Devenir Testeur
          </a>
        </div>
      )}
    </nav>
  );
}