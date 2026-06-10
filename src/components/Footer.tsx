export function Footer() {
  return (
    <footer className="bg-white border-t border-sand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <img
            src="/logo.png"
            alt="Logo Zassa"
            className="h-10 w-50 object-contain"
          />
          <p className="text-xs text-sand-400">
            © 2026 Zassa. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}