import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import WhatsAppFloating from "./components/WhatsAppFloating"; // 1. Importas el componente

const products = [
  {
    id: 1,
    name: "Acetaminofén 500mg",
    price: "5.200",
    category: "Analgésico",
    image: "https://images.unsplash.com/photo-1585435557343-3b092031a831",
    description:
      "Alivia dolor leve a moderado y ayuda a controlar la fiebre. Ideal para dolor de cabeza, malestar general y molestias musculares.",
  },
  {
    id: 2,
    name: "Ibuprofeno 400mg",
    price: "8.500",
    category: "Antiinflamatorio",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae",
    description:
      "Antiinflamatorio no esteroideo que ayuda a disminuir inflamacion, dolor y fiebre. Recomendado en molestias articulares y musculares.",
  },
];

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
  };

  useEffect(() => {
    if (!selectedProduct) return;
    const detailSection = document.getElementById("detalle-producto");
    detailSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [selectedProduct]);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    section?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleGoToSection = (sectionId) => {
    if (selectedProduct) {
      setSelectedProduct(null);
      setTimeout(() => scrollToSection(sectionId), 0);
      return;
    }
    scrollToSection(sectionId);
  };

  return (
    <div className="min-h-screen bg-medical font-sans">
      <Header
        products={products}
        onSelectProduct={handleSelectProduct}
        onGoToCatalog={() => handleGoToSection("catalogo")}
        onGoToAbout={() => handleGoToSection("nosotros")}
        onGoToContact={() => handleGoToSection("contacto")}
      />
      <Hero
        onGoToCatalog={() => handleGoToSection("catalogo")}
        onGoToAbout={() => handleGoToSection("nosotros")}
      />

      {selectedProduct ? (
        <ProductDetail
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
        />
      ) : (
        <>
          <main id="catalogo" className="container mx-auto px-4 py-16 scroll-mt-28">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-3xl font-bold text-gray-800">Productos Destacados</h2>
                <p className="text-gray-500 mt-2">Calidad garantizada en cada entrega</p>
              </div>
              <button className="text-brand font-semibold hover:underline">Ver todos</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  name={product.name}
                  price={product.price}
                  category={product.category}
                  image={product.image}
                  onViewDetails={() => handleSelectProduct(product)}
                />
              ))}
            </div>
          </main>

          <section
            id="nosotros"
            className="py-20 scroll-mt-28 bg-gradient-to-r from-red-300/75 via-red-200/70 to-red-400/75 border-y border-red-300"
          >
            <div className="container mx-auto px-4">
              <span className="text-brand font-bold tracking-widest text-xs uppercase bg-red-200/90 px-3 py-1 rounded-full">
                Sobre nosotros
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-5">
                Cuidado farmaceutico con enfoque humano
              </h2>
              <p className="text-slate-700 mt-5 leading-relaxed max-w-3xl text-lg">
                Somos una farmacia orientada a brindar atencion cercana, productos confiables y
                entregas rapidas. Nuestro compromiso es que cada familia encuentre soluciones
                seguras para su bienestar diario con acompanamiento profesional.
              </p>
              <div className="grid md:grid-cols-3 gap-5 mt-10">
                <div className="bg-white/85 rounded-2xl p-6 border border-red-200 shadow-md shadow-red-100/40">
                  <p className="text-base font-bold text-brand uppercase tracking-wide">Mision</p>
                  <p className="text-slate-700 mt-2">
                    Facilitar el acceso a medicamentos de calidad con asesoria responsable.
                  </p>
                </div>
                <div className="bg-white/85 rounded-2xl p-6 border border-red-200 shadow-md shadow-red-100/40">
                  <p className="text-base font-bold text-brand uppercase tracking-wide">Vision</p>
                  <p className="text-slate-700 mt-2">
                    Ser la farmacia de confianza en servicio digital y atencion personalizada.
                  </p>
                </div>
                <div className="bg-white/85 rounded-2xl p-6 border border-red-200 shadow-md shadow-red-100/40">
                  <p className="text-base font-bold text-brand uppercase tracking-wide">Valores</p>
                  <p className="text-slate-700 mt-2">
                    Cercania, transparencia, rapidez y compromiso con la salud de nuestros clientes.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section id="contacto" className="py-20 pb-16 scroll-mt-28 bg-white">
            <div className="container mx-auto px-4">
              <span className="text-brand font-bold tracking-widest text-xs uppercase bg-red-100 px-3 py-1 rounded-full">
                Contacto
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mt-5">
                Estamos listos para ayudarte
              </h2>
              <p className="text-slate-600 mt-5 leading-relaxed max-w-2xl text-lg">
                Escríbenos por WhatsApp o visita nuestra sede para recibir orientacion sobre
                productos, disponibilidad y tiempos de entrega.
              </p>
              <div className="grid md:grid-cols-2 gap-5 mt-10">
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <p className="text-base font-bold text-slate-800">WhatsApp</p>
                  <p className="text-slate-600 mt-1">+57 300 000 0000</p>
                </div>
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <p className="text-base font-bold text-slate-800">Direccion</p>
                  <p className="text-slate-600 mt-1">Calle Principal #123, Centro</p>
                </div>
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <p className="text-base font-bold text-slate-800">Correo</p>
                  <p className="text-slate-600 mt-1">contacto@farmaplus.com</p>
                </div>
                <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <p className="text-base font-bold text-slate-800">Horario</p>
                  <p className="text-slate-600 mt-1">Lunes a Sabado: 8:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
      
      <footer className="bg-gradient-to-r from-red-900 via-red-800 to-red-900 text-white py-12 mt-20 border-t border-red-700">
        <div className="container mx-auto px-4 text-center">
          <p className="text-red-100">© 2026 Farmacia . Todos los derechos reservados.</p>
        </div>
      </footer>
      <WhatsAppFloating />
    
    </div>
  );
}

export default App;