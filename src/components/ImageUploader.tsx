import React, { useState, useRef } from 'react';
import {
  Upload,
  Image as ImageIcon,
  Trash2,
  Star,
  Plus,
  Link as LinkIcon,
  Laptop,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';

interface ImageUploaderProps {
  images: string[];
  onChange: (images: string[]) => void;
  maxImages?: number;
}

/**
 * Compresses and resizes an image file locally in the browser to maintain high visual quality
 * while preventing Firestore document limit issues (~100-180KB compressed base64 JPEG).
 */
const processAndCompressImage = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      reject(new Error('Le fichier sélectionné n\'est pas une image valide.'));
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const MAX_WIDTH = 1200;
        const MAX_HEIGHT = 1200;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height = Math.round((height * MAX_WIDTH) / width);
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width = Math.round((width * MAX_HEIGHT) / height);
            height = MAX_HEIGHT;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Erreur de contexte canvas 2D'));
          return;
        }

        // Draw and compress to high quality JPEG
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        // 0.84 provides pristine clinical sharpness with great compression
        const dataUrl = canvas.toDataURL('image/jpeg', 0.84);
        resolve(dataUrl);
      };

      img.onerror = () => reject(new Error('Impossible de lire l\'image.'));
      img.src = event.target?.result as string;
    };

    reader.onerror = () => reject(new Error('Erreur de lecture du fichier.'));
    reader.readAsDataURL(file);
  });
};

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  images,
  onChange,
  maxImages = 5,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [customUrl, setCustomUrl] = useState('');

  // Handle files selected from file dialog (Desktop / Laptop)
  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setErrorMessage(null);
    setIsProcessing(true);

    try {
      const newImages: string[] = [];
      const filesToProcess = Array.from(files).slice(0, maxImages - images.length);

      if (filesToProcess.length === 0) {
        setErrorMessage(`Limite maximale de ${maxImages} images atteinte.`);
        setIsProcessing(false);
        return;
      }

      for (const file of filesToProcess) {
        try {
          const compressed = await processAndCompressImage(file);
          newImages.push(compressed);
        } catch (err: any) {
          console.error('Error processing file:', file.name, err);
          setErrorMessage(err.message || 'Erreur lors du traitement de l\'image.');
        }
      }

      if (newImages.length > 0) {
        onChange([...images, ...newImages]);
      }
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleRemoveImage = (indexToRemove: number) => {
    const updated = images.filter((_, idx) => idx !== indexToRemove);
    onChange(updated);
  };

  const handleSetMainImage = (indexToPromote: number) => {
    if (indexToPromote === 0) return;
    const item = images[indexToPromote];
    const rest = images.filter((_, idx) => idx !== indexToPromote);
    onChange([item, ...rest]);
  };

  const handleAddUrl = () => {
    if (!customUrl.trim()) return;
    if (images.length >= maxImages) {
      setErrorMessage(`Limite maximale de ${maxImages} images atteinte.`);
      return;
    }
    onChange([...images, customUrl.trim()]);
    setCustomUrl('');
    setShowUrlInput(false);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block font-bold text-slate-800 text-xs flex items-center gap-1.5">
          <ImageIcon className="w-3.5 h-3.5 text-sky-600" />
          <span>Photos du Dispositif Médical ({images.length}/{maxImages})</span>
        </label>
        <span className="text-[11px] text-slate-500 font-medium">
          Téléchargement direct depuis votre bureau
        </span>
      </div>

      {/* Drag & Drop Desktop Upload Zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-2xl p-4 sm:p-6 text-center cursor-pointer transition-all ${
          isDragging
            ? 'border-sky-500 bg-sky-50/80 scale-[1.01]'
            : 'border-slate-300 hover:border-sky-400 bg-slate-50/60 hover:bg-slate-50'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png, image/jpeg, image/jpg, image/webp"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />

        <div className="flex flex-col items-center justify-center gap-2">
          {isProcessing ? (
            <div className="flex flex-col items-center gap-2 py-2">
              <Loader2 className="w-8 h-8 text-sky-600 animate-spin" />
              <span className="text-xs font-bold text-sky-700">
                Traitement et optimisation de la photo en cours...
              </span>
            </div>
          ) : (
            <>
              <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center shadow-xs">
                <Laptop className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800">
                  <span className="text-sky-600 hover:underline">
                    Parcourir les fichiers de votre bureau
                  </span>{' '}
                  ou glisser-déposer vos photos ici
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Formats acceptés : PNG, JPG, JPEG, WEBP (compression automatique sans perte de netteté)
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 font-bold text-[11px] shadow-2xs mt-1">
                <Upload className="w-3.5 h-3.5 text-sky-600" />
                <span>Sélectionner depuis l'ordinateur / le bureau</span>
              </div>
            </>
          )}
        </div>
      </div>

      {errorMessage && (
        <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Uploaded Images Preview Gallery */}
      {images.length > 0 && (
        <div>
          <span className="text-[11px] font-bold text-slate-600 block mb-2">
            Photos associées au produit (la première est l'image principale du catalogue) :
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {images.map((imgUrl, idx) => (
              <div
                key={idx}
                className={`relative group rounded-xl overflow-hidden border-2 transition-all bg-white ${
                  idx === 0
                    ? 'border-sky-600 ring-2 ring-sky-500/20 shadow-xs'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="aspect-square bg-slate-100 relative flex items-center justify-center overflow-hidden">
                  <img
                    src={imgUrl}
                    alt={`Aperçu ${idx + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  {idx === 0 && (
                    <div className="absolute top-1.5 left-1.5 bg-sky-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-xs flex items-center gap-1">
                      <Star className="w-2.5 h-2.5 fill-current" />
                      <span>Principale</span>
                    </div>
                  )}
                </div>

                <div className="p-1.5 bg-white border-t border-slate-100 flex items-center justify-between gap-1">
                  {idx !== 0 ? (
                    <button
                      type="button"
                      onClick={() => handleSetMainImage(idx)}
                      className="text-[10px] font-bold text-sky-600 hover:text-sky-800 flex items-center gap-0.5 px-1 py-0.5 rounded hover:bg-sky-50"
                      title="Définir comme photo principale"
                    >
                      <Star className="w-3 h-3" />
                      <span>Principale</span>
                    </button>
                  ) : (
                    <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-0.5 px-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Par défaut</span>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => handleRemoveImage(idx)}
                    className="p-1 rounded text-rose-500 hover:text-rose-700 hover:bg-rose-50"
                    title="Supprimer cette photo"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Alternative URL Link Toggle */}
      <div className="pt-1">
        {!showUrlInput ? (
          <button
            type="button"
            onClick={() => setShowUrlInput(true)}
            className="text-[11px] font-semibold text-slate-500 hover:text-sky-600 flex items-center gap-1 cursor-pointer transition-colors"
          >
            <LinkIcon className="w-3 h-3" />
            <span>Ou ajouter une image via une URL Web</span>
          </button>
        ) : (
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
            <span className="text-[11px] font-bold text-slate-700 block">
              Lien web vers l'image :
            </span>
            <div className="flex gap-2">
              <input
                type="url"
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                placeholder="https://exemple.com/photo.jpg"
                className="flex-1 px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-mono"
              />
              <button
                type="button"
                onClick={handleAddUrl}
                className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs"
              >
                Ajouter
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowUrlInput(false);
                  setCustomUrl('');
                }}
                className="px-2 py-1.5 text-xs text-slate-500 hover:text-slate-700"
              >
                Annuler
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
