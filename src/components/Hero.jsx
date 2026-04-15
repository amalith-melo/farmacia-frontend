import { ShieldCheck, Truck, Clock } from 'lucide-react';

const Hero = ({ onGoToCatalog, onGoToAbout }) => {
  return (
    <section className="py-16 bg-gradient-to-br from-red-300/70 via-red-200/65 to-red-400/70 border-b border-red-300">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2">
          <span className="text-brand font-bold tracking-widest text-sm uppercase bg-red-200/90 px-3 py-1 rounded-full">
            Servicio Farmacéutico Profesional
          </span>
          <h1 className="text-5xl font-extrabold text-gray-900 mt-6 leading-tight">
            Tu bienestar, <br />
            <span className="text-brand">en buenas manos.</span>
          </h1>
          <p className="text-gray-600 text-lg mt-6">
            Llevamos medicamentos y productos de cuidado personal hasta tu puerta con la rapidez y seguridad que necesitas.
          </p>
          <div className="flex gap-4 mt-10">
            <button
              type="button"
              onClick={onGoToCatalog}
              className="bg-brand text-white px-8 py-4 rounded-xl font-bold hover:bg-brand-dark transition-all shadow-lg shadow-red-200"
            >
              Ver Catálogo
            </button>
            <button
              type="button"
              onClick={onGoToAbout}
              className="bg-white/85 border-2 border-red-200 text-red-700 px-8 py-4 rounded-xl font-bold hover:bg-white hover:border-red-300 transition-all shadow-sm"
            >
              Saber más
            </button>
          </div>
        </div>
        
        <div className="md:w-1/2 relative">
          <div className="absolute -inset-3 bg-red-500/35 blur-2xl rounded-3xl -z-10" />
          <div className="rounded-3xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 border border-red-300/90">
            <img 
              src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=80&w=800" 
              alt="Farmacia" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;