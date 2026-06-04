// ============================================================
// SIRA — useAssistant
// Hook para el chat assistant con motor de reglas
// ============================================================

import { useState, useCallback, useRef, useEffect } from 'react';
import { processAssistantMessage, getWelcomeMessage } from '@/utils/assistantEngine';

const TYPING_DELAY_MS = 800; // Simula tiempo de "procesamiento"

/**
 * Hook para gestionar el estado y lógica del SIRA Assistant.
 * @param {Array} risks - Array de riesgos del contexto
 * @returns {Object} Estado y handlers del assistant
 */
export function useAssistant(risks = []) {
  const [isOpen, setIsOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState(() => [
    {
      id: 'welcome',
      sender: 'bot',
      text: getWelcomeMessage(),
      timestamp: new Date().toISOString(),
    },
  ]);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll al último mensaje
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, scrollToBottom]);

  // Auto-focus input cuando se abre
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  /**
   * Envía un mensaje del usuario y genera respuesta del bot.
   * @param {string} text - Texto del mensaje
   */
  const sendMessage = useCallback((text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // Simular delay de procesamiento
    setTimeout(() => {
      const response = processAssistantMessage(text.trim(), risks);
      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: response,
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, TYPING_DELAY_MS);
  }, [risks]);

  const togglePanel = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const openPanel = useCallback(() => setIsOpen(true), []);
  const closePanel = useCallback(() => setIsOpen(false), []);

  const clearChat = useCallback(() => {
    setMessages([{
      id: 'welcome-reset',
      sender: 'bot',
      text: getWelcomeMessage(),
      timestamp: new Date().toISOString(),
    }]);
  }, []);

  return {
    isOpen,
    isTyping,
    messages,
    messagesEndRef,
    inputRef,
    sendMessage,
    togglePanel,
    openPanel,
    closePanel,
    clearChat,
  };
}

export default useAssistant;
