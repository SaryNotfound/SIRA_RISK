// ============================================================
// SIRA — TypingIndicator
// Animación de "escribiendo..." para el chat
// ============================================================

export function TypingIndicator() {
  return (
    <div className="flex items-start gap-2.5 animate-fade-in">
      {/* Avatar del bot */}
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center flex-shrink-0 mt-0.5 text-white text-xs font-bold">
        S
      </div>

      {/* Burbuja con animación */}
      <div className="bg-dark-700 border border-dark-600 rounded-xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
        <span
          className="w-1.5 h-1.5 rounded-full bg-dark-400 animate-bounce-dot"
          style={{ animationDelay: '0ms' }}
          aria-hidden="true"
        />
        <span
          className="w-1.5 h-1.5 rounded-full bg-dark-400 animate-bounce-dot"
          style={{ animationDelay: '160ms' }}
          aria-hidden="true"
        />
        <span
          className="w-1.5 h-1.5 rounded-full bg-dark-400 animate-bounce-dot"
          style={{ animationDelay: '320ms' }}
          aria-hidden="true"
        />
        <span className="sr-only">SIRA está procesando tu consulta...</span>
      </div>
    </div>
  );
}

export default TypingIndicator;
