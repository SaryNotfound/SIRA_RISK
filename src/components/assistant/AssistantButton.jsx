// ============================================================
// SIRA — AssistantButton
// Botón flotante (FAB) para abrir el SIRA Assistant
// ============================================================

import { Bot, X } from 'lucide-react';
import { useRisk } from '@/context/RiskContext';
import { useAssistant } from '@/hooks/useAssistant';
import { AssistantPanel } from './AssistantPanel';

/**
 * Botón flotante del asistente (FAB) + Panel de chat.
 * Se posiciona en la esquina inferior derecha de la pantalla.
 * Es global: funciona en todas las páginas.
 */
export function AssistantButton() {
  const { risks } = useRisk();
  const {
    isOpen,
    isTyping,
    messages,
    messagesEndRef,
    inputRef,
    sendMessage,
    togglePanel,
    closePanel,
    clearChat,
  } = useAssistant(risks);

  return (
    <>
      {/* Panel del chat */}
      <AssistantPanel
        isOpen={isOpen}
        isTyping={isTyping}
        messages={messages}
        messagesEndRef={messagesEndRef}
        inputRef={inputRef}
        onClose={closePanel}
        onSend={sendMessage}
        onClear={clearChat}
      />

      {/* FAB Button */}
      <button
        onClick={togglePanel}
        className={`
          assistant-btn fixed bottom-4 right-4 z-50
          w-13 h-13 rounded-2xl shadow-lg
          flex items-center justify-center
          transition-all duration-300
          ${isOpen
            ? 'bg-dark-700 border border-dark-600 text-slate-100 rotate-0'
            : 'bg-gradient-to-br from-primary-500 to-secondary-600 text-white animate-pulse-ring'
          }
        `}
        style={{ width: '52px', height: '52px' }}
        aria-label={isOpen ? 'Cerrar SIRA Assistant' : 'Abrir SIRA Assistant'}
        aria-expanded={isOpen}
        title="SIRA Assistant"
        id="btn-assistant-fab"
      >
        <div className={`transition-all duration-300 ${isOpen ? 'rotate-0' : 'rotate-0'}`}>
          {isOpen
            ? <X className="w-5 h-5" />
            : <Bot className="w-5 h-5" />
          }
        </div>
      </button>
    </>
  );
}

export default AssistantButton;
