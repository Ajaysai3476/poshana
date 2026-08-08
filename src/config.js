export const WHATSAPP_NUMBER = '919390397958';

export const getWhatsAppLink = (text = '') => {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
};
