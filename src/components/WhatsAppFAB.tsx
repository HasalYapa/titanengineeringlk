import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFAB() {
  const phoneNumber = '+94779654866'; // WhatsApp number
  const message = encodeURIComponent('Hello! I would like to inquire about your house design services.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 hover:scale-110 transition-all cursor-pointer shadow-green-500/30 font-sans"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-7 h-7 fill-current" />
      
      {/* Pulse effect */}
      <div className="absolute inset-0 rounded-full border-2 border-green-500 animate-ping opacity-75" />
    </motion.a>
  );
}
