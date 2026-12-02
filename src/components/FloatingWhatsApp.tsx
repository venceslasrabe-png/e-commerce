import React from 'react';
import { Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const FloatingWhatsApp: React.FC = () => {
  const { settings } = useStore();

  const directUrl = `https://wa.me/${settings.whatsappRaw}?text=${encodeURIComponent('Bonjour INNOMED, j’aimerais poser une question sur vos fournitures médicales ou vérifier la disponibilité d’un produit.')}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 no-print">
      <a
        href={directUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-lg transition-colors"
        title={`Contacter INNOMED sur WhatsApp : ${settings.whatsappNumber}`}
      >
        <Phone className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">Conseiller WhatsApp</span>
      </a>
    </div>
  );
};
