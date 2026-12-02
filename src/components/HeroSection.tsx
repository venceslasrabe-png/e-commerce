import React from 'react';
import { Phone, ArrowRight, FileCheck2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATALOG_IMAGES } from '../assets/catalogImages';

interface HeroSectionProps {
  onExploreCatalog: () => void;
  onRequestQuote: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCatalog,
  onRequestQuote,
}) => {
  const { settings } = useStore();

  return (
    <section className="bg-white border-b border-slate-200 no-print">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Editorial Content */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs font-semibold text-sky-700 tracking-wide">
              Centrale biomédicale · Pointe-Noire &amp; Brazzaville
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 tracking-tight leading-[1.12] text-balance">
              Fournitures médicales et matériel chirurgical de confiance.
            </h1>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
              Nous accompagnons les médecins, cliniques, hôpitaux et pharmacies de la République du Congo avec des dispositifs certifiés, des tarifs clairs en Francs CFA et une préparation rapide de vos commandes et proformas.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={onExploreCatalog}
                className="px-6 py-3 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-semibold text-sm transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Parcourir le catalogue</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onRequestQuote}
                className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-sm transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap"
              >
                <FileCheck2 className="w-4 h-4 text-sky-700" />
                <span>Devis proforma</span>
              </button>

              <a
                href={`https://wa.me/${settings.whatsappRaw}?text=${encodeURIComponent('Bonjour INNOMED, je souhaite échanger avec un conseiller pour un approvisionnement médical.')}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-3 rounded-xl text-emerald-700 hover:bg-emerald-50 font-semibold text-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>{settings.whatsappNumber}</span>
              </a>
            </div>

            {/* Quiet Unboxed Trust Strip */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-500">
              <span>Normes CE &amp; ISO 13485</span>
              <span aria-hidden="true">·</span>
              <span>Factures proforma PDF</span>
              <span aria-hidden="true">·</span>
              <span>Livraison Pointe-Noire &amp; Brazzaville</span>
            </div>
          </div>

          {/* Right Documentary Clinical Photography */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] sm:min-h-[320px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src={CATALOG_IMAGES.heroTeam}
                alt="Équipe de médecins et pharmacienne vérifiant un appareil de diagnostic dans une clinique à Pointe-Noire"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <p className="text-xs text-sky-200 font-medium">
                  Contrôle qualité &amp; mise en service
                </p>
                <p className="text-sm font-semibold text-white mt-0.5 leading-snug">
                  Accompagnement des praticiens et responsables d’achats hospitaliers à Pointe-Noire et Brazzaville.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
