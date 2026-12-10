import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, ExternalLink, CheckCheck, Sparkles } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

const WHATSAPP_NUMBER = '918778459305';

export default function WhatsAppBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Vanakkam! Welcome to Fastdriveee.\nLooking for calm, 1-on-1 doorstep driving sessions with well-experienced instructors? Pick a topic below:',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const quickReplies = [
    { label: 'Own Car Training', key: 'own_car' },
    { label: 'Morning / Evening Slots', key: 'timings' },
    { label: 'Doorstep Pickup Info', key: 'doorstep' },
    { label: 'Call +91 87784 59305', key: 'callback' },
  ];

  const botResponses = {
    own_car:
      'Yes! You can learn Manual or Automatic right on your own vehicle or with our structured 1-on-1 doorstep mentoring. Zero group distractions!',
    timings:
      'We operate 7 days a week from 6:00 AM to 8:00 PM! Early morning and evening slots are available.',
    doorstep:
      'Our well-experienced instructors come right to your doorstep on time and drop you back at your home after every session.',
    callback:
      'Call or WhatsApp our coordinator directly at +91 87784 59305, or tap "Continue on WhatsApp" below!',
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  const handleQuickReply = (option) => {
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'user', text: option.label, time: timeNow },
    ]);

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: botResponses[option.key] || 'Reach us anytime at +91 87784 59305!',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 700);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const query = inputText.trim();
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'user', text: query, time: timeNow },
    ]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: `Thanks for messaging! Tap "Continue on WhatsApp" below or call +91 87784 59305 so our instructor can confirm your slot for "${query}".`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 800);
  };

  const whatsappDirectUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hi Fastdriveee, I would like to book my doorstep driving slot!'
  )}`;

  return (
    <div className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 24, stiffness: 280 }}
            className="mb-3 w-[calc(100vw-24px)] sm:w-[360px] bg-[#080D0B] rounded-3xl shadow-2xl border border-[#24342D] overflow-hidden flex flex-col"
          >
            {/* Header with Authentic WhatsApp Icon */}
            <div className="bg-[#0C1411] border-b border-[#1C2B24] p-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full bg-[#25D366]/15 border border-[#25D366]/50 flex items-center justify-center text-[#25D366]">
                  <WhatsAppIcon className="w-5 h-5" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#25D366] border-2 border-[#0C1411]" />
                </div>
                <div>
                  <h4 className="font-display font-bold italic text-sm leading-tight flex items-center gap-1.5">
                    <span>Fastdriveee WhatsApp</span>
                    <Sparkles className="w-3.5 h-3.5 text-[#00A872]" />
                  </h4>
                  <span className="text-[11px] text-[#34D399]">+91 87784 59305 • Replies instantly</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close WhatsApp bot"
                className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="p-3.5 h-[270px] overflow-y-auto space-y-3 bg-[#050806]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                      msg.sender === 'user'
                        ? 'bg-[#00A872] text-black font-medium rounded-tr-none'
                        : 'bg-[#0C1411] border border-[#1C2B24] text-gray-200 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                    <div className="flex items-center justify-end gap-1 mt-1 text-[9.5px] opacity-70">
                      <span>{msg.time}</span>
                      {msg.sender === 'user' && <CheckCheck className="w-3 h-3" />}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-1.5 bg-[#0C1411] border border-[#1C2B24] px-3.5 py-2.5 rounded-2xl w-16">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00A872] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00A872] animate-bounce [animation-delay:0.15s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00A872] animate-bounce [animation-delay:0.3s]" />
                </div>
              )}

              {!isTyping && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {quickReplies.map((opt) => (
                    <button
                      key={opt.key}
                      onClick={() => handleQuickReply(opt)}
                      className="text-[11px] font-semibold bg-[#0C1411] hover:bg-[#00A872] text-[#00A872] hover:text-black border border-[#24342D] hover:border-[#00A872] px-2.5 py-1.5 rounded-full transition-colors cursor-pointer"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Footer Input + Direct WA Link */}
            <div className="bg-[#0C1411] border-t border-[#1C2B24] p-2.5 space-y-2">
              <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Ask a question..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="flex-1 bg-black border border-[#24342D] rounded-full px-3.5 py-2 text-[16px] sm:text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#00A872]"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="w-9 h-9 rounded-full bg-[#00A872] hover:bg-[#009464] text-black flex items-center justify-center flex-shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#1EB958] text-black font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-black" />
                <span>Continue on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Authentic WhatsApp Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open WhatsApp assistant"
        className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white flex items-center justify-center shadow-[0_8px_30px_rgba(37,211,102,0.5)] border-2 border-black cursor-pointer relative transition-colors"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-black" />
        ) : (
          <>
            <WhatsAppIcon className="w-7 h-7 text-white" />
            <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#00A872] border-2 border-black animate-ping" />
            <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#00A872] border-2 border-black" />
          </>
        )}
      </motion.button>
    </div>
  );
}
