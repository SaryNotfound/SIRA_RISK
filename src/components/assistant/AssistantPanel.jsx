// ============================================================
// SIRA — AssistantPanel
// Panel de chat del SIRA Assistant
// ============================================================

import { useState, useRef, useEffect } from 'react';
import { X, Send, Trash2, ChevronDown, Bot } from 'lucide-react';
import { ChatBubble } from './ChatBubble';
import { TypingIndicator } from './TypingIndicator';
import PropTypes from 'prop-types';

const SUGGESTED_QUERIES = [
  'riesgos críticos',
  'resumen general',
  'riesgos por fase',
  'total riesgos',
];

/**
 * Panel de chat del SIRA Assistant.
 * @param {boolean} isOpen - Visibilidad del panel
 * @param {boolean} isTyping - Si el bot está "escribiendo"
 * @param {Array} messages - Array de mensajes
 * @param {React.RefObject} messagesEndRef - Ref al final de mensajes
 * @param {React.RefObject} inputRef - Ref al input
 * @param {Function} onClose - Cerrar panel
 * @param {Function} onSend - Enviar mensaje
 * @param {Function} onClear - Limpiar chat
 */
export function AssistantPanel({
  isOpen,
  isTyping,
  messages,
  messagesEndRef,
  inputRef,
  onClose,
  onSend,
  onClear,
}) {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim() || isTyping) return;
    onSend(input.trim());
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className={`
        fixed bottom-20 right-4 z-50
        w-[calc(100vw-2rem)] sm:w-[400px]
        bg-dark-800 border border-dark-700 rounded-2xl shadow-2xl
        flex flex-col
        max-h-[70vh] sm:max-h-[600px]
        animate-slide-in-up
      `}
      role="dialog"
      aria-label="SIRA Assistant"
      aria-modal="false"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-dark-700 flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center flex-shrink-0">
            <Bot className="w-4 h-4 text-white" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-100 leading-tight">SIRA Assistant</p>
            <p className="text-[10px] text-success-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-success-500 animate-pulse" />
              En línea · Motor de reglas
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onClear}
            className="btn-icon"
            title="Limpiar chat"
            aria-label="Limpiar historial del chat"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="btn-icon"
            aria-label="Cerrar asistente"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mensajes */}
      <div className="flex-1 overflow-y-auto scroll-area p-4 space-y-4">
        {messages.map(msg => (
          <ChatBubble key={msg.id} message={msg} />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Sugerencias rápidas */}
      {messages.length <= 1 && (
        <div className="px-4 py-2 border-t border-dark-700/50 flex-shrink-0">
          <p className="text-[10px] text-dark-600 mb-2">Sugerencias rápidas:</p>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_QUERIES.map(q => (
              <button
                key={q}
                onClick={() => onSend(q)}
                className="text-xs px-2.5 py-1 rounded-full bg-dark-700 border border-dark-600 text-dark-400 hover:text-primary-400 hover:border-primary-500/40 transition-all duration-150"
                aria-label={`Consultar: ${q}`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="px-4 py-3 border-t border-dark-700 flex gap-2 flex-shrink-0">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Consulta algo... (ej: riesgos críticos)"
          className="sira-input flex-1 text-sm"
          aria-label="Escribe tu consulta al asistente"
          disabled={isTyping}
          maxLength={200}
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isTyping}
          className="btn-primary px-3 py-2 flex-shrink-0"
          aria-label="Enviar consulta"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

AssistantPanel.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  isTyping: PropTypes.bool.isRequired,
  messages: PropTypes.array.isRequired,
  messagesEndRef: PropTypes.object.isRequired,
  inputRef: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired,
  onSend: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
};

export default AssistantPanel;
