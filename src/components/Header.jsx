import { Search, Menu, MessageCircle } from "lucide-react";
import { useState } from "react";

const Header = ({ products = [], onSelectProduct, onGoToCatalog, onGoToAbout, onGoToContact }) => {
  const telefono = "573046373793";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const normalizedTerm = searchTerm.trim().toLowerCase();
  const relatedProducts = normalizedTerm
    ? products
        .filter((product) => {
          const searchableText = `${product.name} ${product.category}`.toLowerCase();
          return searchableText.includes(normalizedTerm);
        })
        .slice(0, 5)
    : [];

  const handleChooseProduct = (product) => {
    if (onSelectProduct) {
      onSelectProduct(product);
    }
    setSearchTerm("");
  };

  const handleCatalogClick = (event) => {
    event.preventDefault();
    if (onGoToCatalog) {
      onGoToCatalog();
    }
  };

  const handleAboutClick = (event) => {
    event.preventDefault();
    if (onGoToAbout) {
      onGoToAbout();
    }
  };

  const handleContactClick = (event) => {
    event.preventDefault();
    if (onGoToContact) {
      onGoToContact();
    }
  };

  const handleHomeClick = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleMobileHome = (event) => {
    handleHomeClick(event);
    setIsMenuOpen(false);
  };

  const handleMobileCatalog = (event) => {
    handleCatalogClick(event);
    setIsMenuOpen(false);
  };

  const handleMobileAbout = (event) => {
    handleAboutClick(event);
    setIsMenuOpen(false);
  };

  const handleMobileContact = (event) => {
    handleContactClick(event);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-8">
          
          {/* Logo - Tu Identidad */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-black text-brand tracking-tighter italic">
              FARMA<span className="text-slate-800">PLUS</span>
            </h1>
          </div>

          {/* Buscador Central - UX de acceso rápido */}
          <div className="hidden md:flex flex-grow max-w-xl relative">
            <input
              type="text"
              placeholder="¿Qué medicamento buscas hoy?"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-full py-2.5 px-12 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all"
            />
            <Search className="absolute left-4 top-3 text-slate-400" size={20} />

            {normalizedTerm && (
              <div className="absolute top-14 left-0 right-0 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50">
                {relatedProducts.length > 0 ? (
                  relatedProducts.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => handleChooseProduct(product)}
                      className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                      <p className="text-sm font-semibold text-slate-800">{product.name}</p>
                      <p className="text-xs text-slate-500">
                        {product.category} - ${product.price}
                      </p>
                    </button>
                  ))
                ) : (
                  <p className="px-4 py-3 text-sm text-slate-500">
                    No hay productos relacionados.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Navegación y Botón WhatsApp */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex gap-6 text-sm font-bold text-slate-600 uppercase tracking-wide">
              <li>
                <a href="#" onClick={handleHomeClick} className="hover:text-brand transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#catalogo"
                  onClick={handleCatalogClick}
                  className="hover:text-brand transition-colors"
                >
                  Productos
                </a>
              </li>
              <li>
                <a
                  href="#nosotros"
                  onClick={handleAboutClick}
                  className="hover:text-brand transition-colors"
                >
                  Nosotros
                </a>
              </li>
              <li>
                <a
                  href="#contacto"
                  onClick={handleContactClick}
                  className="hover:text-brand transition-colors"
                >
                  Contacto
                </a>
              </li>
            </ul>
            
            {/* Botón de WhatsApp - El cierre de venta */}
            <a 
              href={`https://wa.me/${telefono}?text=${encodeURIComponent("Hola, deseo recibir asesoria sobre sus medicamentos.")}`}
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-full font-bold hover:shadow-lg hover:shadow-green-200 transition-all transform hover:-translate-y-0.5"
            >
              <MessageCircle size={18} fill="currentColor" />
              WhatsApp
            </a>
          </nav>

          {/* Menú móvil */}
          <button className="lg:hidden text-slate-800" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu size={28} />
          </button>
        </div>

        {isMenuOpen && (
          <nav className="lg:hidden mt-4 bg-white border border-slate-200 rounded-2xl shadow-lg p-2">
            <ul className="flex flex-col text-sm font-bold text-slate-700 uppercase tracking-wide">
              <li>
                <a
                  href="#"
                  onClick={handleMobileHome}
                  className="block px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#catalogo"
                  onClick={handleMobileCatalog}
                  className="block px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Productos
                </a>
              </li>
              <li>
                <a
                  href="#nosotros"
                  onClick={handleMobileAbout}
                  className="block px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Nosotros
                </a>
              </li>
              <li>
                <a
                  href="#contacto"
                  onClick={handleMobileContact}
                  className="block px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Contacto
                </a>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;