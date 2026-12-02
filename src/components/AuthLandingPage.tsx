import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  Phone,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { InnomedLogo } from './InnomedLogo';
import { CATALOG_IMAGES } from '../assets/catalogImages';

interface AuthLandingPageProps {
  onContinueAsGuest?: () => void;
}

export const AuthLandingPage: React.FC<AuthLandingPageProps> = ({
  onContinueAsGuest,
}) => {
  const { signInWithGoogleAuth, signInWithAppleAuth, settings } = useStore();
  const [loadingProvider, setLoadingProvider] = useState<'google' | 'apple' | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    try {
      setAuthError(null);
      setLoadingProvider('google');
      await signInWithGoogleAuth();
    } catch (err: any) {
      console.error(err);
      if (err?.code !== 'auth/popup-closed-by-user') {
        setAuthError(
          "Impossible de finaliser l'inscription Google. Veuillez réessayer ou autoriser les fenêtres pop-up."
        );
      }
    } finally {
      setLoadingProvider(null);
    }
  };

  const handleAppleSignIn = async () => {
    try {
      setAuthError(null);
      setLoadingProvider('apple');
      await signInWithAppleAuth();
    } catch (err: any) {
      console.error(err);
      if (err?.code !== 'auth/popup-closed-by-user') {
        setAuthError(
          "Impossible de finaliser l'inscription Apple. Veuillez vérifier vos identifiants Apple ID ou continuer avec Google."
        );
      }
    } finally {
      setLoadingProvider(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between">
      {/* Clean Top Bar */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          <InnomedLogo variant="dark" size="md" />

          <div className="flex items-center gap-6 text-xs text-slate-600">
            <span className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>Pointe-Noire · Brazzaville</span>
            </span>
            <a
              href={`https://wa.me/${settings.whatsappRaw}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Assistance : {settings.whatsappNumber}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Split Content */}
      <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-8 sm:py-12 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Real Human Medical Context */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-200 aspect-16/10">
              <img
                src={CATALOG_IMAGES.heroTeam}
                alt="Médecins et pharmaciens hospitaliers inspectant un équipement médical à Pointe-Noire"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white">
                <p className="text-xs text-sky-200 font-medium mb-1">
                  Approvisionnement hospitalier · République du Congo
                </p>
                <p className="text-sm sm:text-base font-semibold leading-snug max-w-xl">
                  Au service des praticiens, cliniques privées, hôpitaux et pharmacies depuis notre dépôt central de {settings.city} ({settings.address}).
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight text-balance">
                Accédez au catalogue professionnel et commandez vos fournitures médicales en FCFA.
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1 text-xs text-slate-600">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>Dispositifs conformes aux normes CE et ISO 13485</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>Factures proforma PDF générées instantanément</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>Expédition directe depuis Pointe-Noire vers Brazzaville et tout le Congo</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Account Creation Card */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-sky-700">
                  Espace Professionnel & Établissements
                </p>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Créer votre compte
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Identifiez-vous en un clic avec Google ou Apple pour enregistrer vos devis, suivre vos commandes et accéder aux tarifs cliniques.
                </p>
              </div>

              {authError && (
                <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 leading-relaxed font-medium">
                  {authError}
                </div>
              )}

              {/* Two Official Signup Options: Google and Apple */}
              <div className="space-y-3">
                <button
                  onClick={handleGoogleSignIn}
                  disabled={loadingProvider !== null}
                  className="w-full py-3.5 px-5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 text-slate-800 font-semibold text-sm flex items-center justify-center gap-3 shadow-2xs transition-all cursor-pointer disabled:opacity-50"
                >
                  {loadingProvider === 'google' ? (
                    <div className="w-5 h-5 border-2 border-sky-600 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.36 24 12 24z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.28c-.24-.72-.38-1.49-.38-2.28s.14-1.56.38-2.28V6.57H1.25C.45 8.16 0 9.98 0 12s.45 3.84 1.25 5.43l4.03-3.15z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.77c1.77 0 3.35.61 4.6 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0 7.36 0 3.26 2.64 1.25 6.57l4.03 3.15c.95-2.83 3.6-4.95 6.72-4.95z"
                      />
                    </svg>
                  )}
                  <span>
                    {loadingProvider === 'google'
                      ? 'Connexion Google en cours...'
                      : 'Créer mon compte avec Google'}
                  </span>
                </button>

                <button
                  onClick={handleAppleSignIn}
                  disabled={loadingProvider !== null}
                  className="w-full py-3.5 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-3 shadow-2xs transition-all cursor-pointer disabled:opacity-50"
                >
                  {loadingProvider === 'apple' ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <svg className="w-5 h-5 fill-current shrink-0" viewBox="0 0 170 170" aria-hidden="true">
                      <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.05-7.7-7.85-12.01-14.4-5.35-8.18-9.59-17.65-12.74-28.43-3.14-10.78-4.71-21.2-4.71-31.25 0-14.54 3.73-26.68 11.19-36.43 7.46-9.75 16.92-14.73 28.37-14.94 4.58 0 9.77 1.25 15.58 3.76 5.81 2.5 9.7 3.82 11.66 3.96 1.77 0 5.86-1.39 12.28-4.17 6.42-2.78 12.06-4.04 16.93-3.77 13.06.66 23.49 5.56 31.3 14.7-11.33 6.87-16.89 16.32-16.68 28.35.22 9.53 3.97 17.51 11.25 23.94 7.28 6.43 15.75 10.02 25.42 10.78-2.61 7.61-5.78 15.01-9.51 22.2zM119.22 31.84c0-7.39 2.65-14.28 7.95-20.67 5.3-6.39 11.89-10.45 19.78-12.17.21 1.74.32 3.42.32 5.04 0 7.29-2.79 14.33-8.38 21.11-5.59 6.78-12.44 10.74-20.55 11.88-.11-1.63-.12-3.36-.12-5.19z" />
                    </svg>
                  )}
                  <span>
                    {loadingProvider === 'apple'
                      ? 'Connexion Apple en cours...'
                      : 'Créer mon compte avec Apple'}
                  </span>
                </button>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex items-start gap-2.5 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <span>
                    Authentification sécurisée Firebase. Vos informations restent strictement confidentielles.
                  </span>
                </div>

                {onContinueAsGuest && (
                  <button
                    onClick={onContinueAsGuest}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 font-semibold text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Consulter le catalogue en mode aperçu public</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            © {new Date().getFullYear()} {settings.storeName} · {settings.address}, {settings.city}
          </span>
          <span>
            RCCM : {settings.rccm} · NIF : {settings.nif}
          </span>
        </div>
      </footer>
    </div>
  );
};
