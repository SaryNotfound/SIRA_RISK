// ============================================================
// SIRA — ChatBubble
// Burbuja de mensaje del chat assistant
// ============================================================

import { formatDateTime } from '@/utils/formatters';
import PropTypes from 'prop-types';

/**
 * Parsea el markdown básico del asistente en elementos React.
 * Soporta: **negrita**, *cursiva*, listas con •
 */
function parseMarkdown(text) {
  if (!text) return null;
  const lines = text.split('\n');
  return lines.map((line, idx) => {
    // Línea vacía
    if (!line.trim()) return <br key={idx} />;

    // Procesar bold e italic en la línea
    const parts = [];
    let remaining = line;
    let key = 0;

    // Reemplazar **texto** con <strong>
    remaining = remaining.replace(/\*\*(.*?)\*\*/g, (match, content) => {
      parts.push({ type: 'strong', content });
      return `___STRONG_${parts.length - 1}___`;
    });

    // Reemplazar *texto* con <em>
    remaining = remaining.replace(/\*(.*?)\*/g, (match, content) => {
      parts.push({ type: 'em', content });
      return `___EM_${parts.length - 1}___`;
    });

    // Reconstruir la línea
    const segments = remaining.split(/(___(?:STRONG|EM)_\d+___)/g);
    const rendered = segments.map((seg, i) => {
      const strongMatch = seg.match(/___STRONG_(\d+)___/);
      const emMatch = seg.match(/___EM_(\d+)___/);
      if (strongMatch) {
        const part = parts[parseInt(strongMatch[1])];
        return <strong key={`s${i}`} className="text-slate-100 font-semibold">{part.content}</strong>;
      }
      if (emMatch) {
        const part = parts[parseInt(emMatch[1])];
        return <em key={`e${i}`} className="text-dark-300">{part.content}</em>;
      }
      return seg ? <span key={`t${i}`}>{seg}</span> : null;
    });

    // Determinar si es una línea de lista
    if (line.startsWith('• ') || line.startsWith('- ') || line.startsWith('↳ ')) {
      return (
        <div key={idx} className="flex items-start gap-2 ml-2">
          <span className="text-primary-400 mt-0.5 flex-shrink-0 text-xs">▸</span>
          <span>{rendered}</span>
        </div>
      );
    }

    return <p key={idx} className="leading-relaxed">{rendered}</p>;
  });
}

/**
 * Burbuja de mensaje del chat.
 * @param {Object} message - {id, sender, text, timestamp}
 */
export function ChatBubble({ message }) {
  const isUser = message.sender === 'user';

  return (
    <div className={`flex items-start gap-2.5 animate-fade-in ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div className={`
        w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white mt-0.5
        ${isUser
          ? 'bg-gradient-to-br from-dark-500 to-dark-600'
          : 'bg-gradient-to-br from-primary-500 to-secondary-500'
        }
      `}
        aria-hidden="true"
      >
        {isUser ? 'U' : 'S'}
      </div>

      {/* Burbuja */}
      <div className={`
        max-w-[80%] rounded-xl text-sm leading-relaxed
        ${isUser
          ? 'bg-primary-600/80 text-slate-100 rounded-tr-sm px-4 py-2.5 border border-primary-500/30'
          : 'bg-dark-700 text-dark-300 rounded-tl-sm px-4 py-3 border border-dark-600 chat-content'
        }
      `}
        role={isUser ? 'note' : 'article'}
        aria-label={isUser ? 'Tu mensaje' : 'Respuesta de SIRA'}
      >
        <div className={`space-y-0.5 text-xs leading-relaxed ${isUser ? 'text-slate-100' : 'text-dark-300'}`}>
          {isUser ? message.text : parseMarkdown(message.text)}
        </div>
        <p className={`text-[10px] mt-2 ${isUser ? 'text-primary-200/60 text-right' : 'text-dark-600'}`}>
          {formatDateTime(message.timestamp)}
        </p>
      </div>
    </div>
  );
}

ChatBubble.propTypes = {
  message: PropTypes.shape({
    id: PropTypes.string,
    sender: PropTypes.oneOf(['user', 'bot']),
    text: PropTypes.string,
    timestamp: PropTypes.string,
  }).isRequired,
};

export default ChatBubble;
