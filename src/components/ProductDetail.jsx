import { ArrowLeft } from "lucide-react";

const ProductDetail = ({ product, onBack }) => {
  const telefono = "573046373793";
  const mensaje = encodeURIComponent(
    `Hola, me interesa comprar el medicamento ${product.name} (${product.category}) con precio $${product.price}.`
  );
  const whatsappUrl = `https://wa.me/${telefono}?text=${mensaje}`;

  return (
    <main id="detalle-producto" className="container mx-auto px-4 py-16 scroll-mt-28">
      <button
        onClick={onBack}
        className="text-brand font-semibold hover:underline mb-8 inline-flex items-center gap-2"
      >
        <ArrowLeft size={18} />
        Volver al catalogo
      </button>

      <section className="bg-white border border-slate-100 rounded-3xl p-6 md:p-10 shadow-sm">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="bg-slate-50 rounded-2xl p-6">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-auto object-contain"
            />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand">
              {product.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3">
              {product.name}
            </h1>
            <p className="text-slate-600 mt-4 leading-relaxed">{product.description}</p>

            <p className="text-3xl font-black text-slate-900 mt-8 mb-6">
              <span className="text-base mr-1 text-slate-400 font-normal">$</span>
              {product.price}
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex bg-[#25D366] text-white px-7 py-3.5 rounded-xl font-bold hover:bg-[#20ba5a] transition-colors shadow-lg shadow-green-100"
            >
              Comprar ahora
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductDetail;
