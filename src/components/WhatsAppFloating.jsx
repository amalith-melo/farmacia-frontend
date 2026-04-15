const WhatsAppFloating = () => {
  const telefono = "573046373793"; // Reemplaza con tu número real
  const mensaje = encodeURIComponent("Hola, tengo una duda sobre un medicamento.");
  const url = `https://wa.me/${telefono}?text=${mensaje}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group flex items-center justify-center"
      aria-label="Contactar por WhatsApp"
    >
      {/* Tooltip opcional que aparece al pasar el mouse */}
      <span className="absolute right-16 bg-white text-slate-800 text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-100">
        ¿Necesitas ayuda?
      </span>
      
      <svg
        viewBox="0 0 24 24"
        width="30"
        height="30"
        aria-hidden="true"
        className="text-white"
      >
        <path
          fill="currentColor"
          d="M20.52 3.48A11.8 11.8 0 0 0 12.04 0C5.44 0 .08 5.36.08 11.95c0 2.1.55 4.16 1.59 5.98L0 24l6.22-1.63a11.9 11.9 0 0 0 5.82 1.49h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.48-8.43ZM12.05 21.84h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.69.97.99-3.6-.24-.37a9.93 9.93 0 0 1-1.53-5.29C2.18 6.46 6.54 2.1 12.05 2.1c2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.9 7c0 5.5-4.47 9.97-9.91 9.97Zm5.45-7.43c-.3-.15-1.78-.88-2.05-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.17.2-.35.23-.65.08-.3-.15-1.25-.46-2.39-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.64-.93-2.25-.24-.58-.5-.5-.68-.5h-.58c-.2 0-.53.08-.8.38-.28.3-1.06 1.03-1.06 2.52s1.08 2.93 1.23 3.13c.15.2 2.13 3.25 5.16 4.55.72.31 1.29.5 1.73.64.73.23 1.4.2 1.93.12.59-.09 1.78-.73 2.03-1.44.25-.71.25-1.32.18-1.44-.08-.12-.28-.2-.58-.35Z"
        />
      </svg>
    </a>
  );
};

export default WhatsAppFloating;