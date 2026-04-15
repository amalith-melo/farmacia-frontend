const ProductCard = ({ name, price, category, image, onViewDetails }) => {
  // Mensaje automático para WhatsApp
  const telefono = "573046373793";
  const mensaje = encodeURIComponent(
    `Hola, me interesa comprar el medicamento ${name} (${category}) con precio $${price}.`
  );
  const whatsappUrl = `https://wa.me/${telefono}?text=${mensaje}`;

  return (
    <article
      onClick={onViewDetails}
      className="group bg-white rounded-[24px] p-5 border border-slate-100 hover:shadow-premium transition-all duration-500 cursor-pointer"
    >
      <div className="relative aspect-square mb-4 overflow-hidden rounded-[20px] bg-slate-50">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="space-y-2">
        <span className="text-[10px] font-bold uppercase tracking-widest text-brand">
          {category}
        </span>
        <h3 className="text-base font-bold text-slate-800 line-clamp-2 min-h-[48px]">
          {name}
        </h3>
        
        <div className="pt-2">
          <p className="text-xl font-black text-slate-900 mb-4">
            <span className="text-sm mr-1 text-slate-400 font-normal">$</span>{price}
          </p>
          
          {/* Botón de compra directa a WhatsApp */}
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="w-full bg-[#25D366] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#20ba5a] transition-colors shadow-lg shadow-green-100"
          >
            Comprar ahora
          </a>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;