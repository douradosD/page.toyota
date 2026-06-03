import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <h1 className="text-2xl font-bold text-red-500">
          Auto Dourado
        </h1>

        <nav className="hidden md:flex gap-6 text-lg">
          <Link to="/">Home</Link>
          <Link to="/veiculos">Veículos</Link>
          <Link to="/contato">Contato</Link>
        </nav>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
          type="button"
          aria-label="Abrir menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="block w-6 h-0.5 bg-white" />
          <span className="block w-6 h-0.5 bg-white" />
          <span className="block w-6 h-0.5 bg-white" />
        </button>
      </div>
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-black px-6 py-8 shadow-xl transition-transform duration-300 ease-in-out ${menuOpen ? "translate-x-0" : "-translate-x-full"
          } md:hidden`}
      >
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-xl font-bold text-red-500">Auto Dourado</h2>
          <button
            className="text-white text-2xl font-bold"
            type="button"
            aria-label="Fechar menu"
            onClick={() => setMenuOpen(false)}
          >
            ×
          </button>
        </div>

        <nav className="flex flex-col gap-6 text-lg">
          <Link to="/" className="block" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link to="/veiculos" className="block" onClick={() => setMenuOpen(false)}>
            Veículos
          </Link>
          <Link to="/contato" className="block" onClick={() => setMenuOpen(false)}>
            Contato
          </Link>
        </nav>
      </aside>

      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </header>
  );
}

export default Navbar;