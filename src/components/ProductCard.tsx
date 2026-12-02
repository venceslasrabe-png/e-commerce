import React, { useState } from 'react';
import {
  ShoppingCart,
  Phone,
  Eye,
  Edit2,
  Trash2,
  PackageCheck,
} from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { formatFCFA } from '../utils/format';
import { getFallbackImageForCategory } from '../assets/catalogImages';

interface ProductCardProps {
  product: Product;
  onOpenDetail: (product: Product) => void;
  onEditProduct?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenDetail,
  onEditProduct,
}) => {
  const { addToCart, settings, isAdmin, deleteProduct } = useStore();
  const [imgFailed, setImgFailed] = useState(false);

  const isOutOfStock = product.stockQuantity <= 0;
  const isLowStock =
    product.stockQuantity > 0 &&
    product.stockQuantity <= product.lowStockThreshold;

  const primaryImage =
    product.images[0] || getFallbackImageForCategory(product.category);

  const quickWhatsAppMessage = `Bonjour INNOMED, je souhaite commander le produit suivant :
• Réf : ${product.reference}
• Désignation : ${product.name}
• Prix : ${formatFCFA(product.price)}
• Quantité souhaitée : 1 unité/boîte.
Pouvez-vous me confirmer la disponibilité et le délai ?`;

  return (
    <article className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden group">
      {/* Product Photography (Primary Visual Focus) */}
      <div
        className="relative aspect-4/3 bg-slate-100 overflow-hidden cursor-pointer"
        onClick={() => onOpenDetail(product)}
      >
        {!imgFailed ? (
          <img
            src={primaryImage}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-500 text-center">
            <PackageCheck className="w-8 h-8 text-slate-400 mb-2" />
            <span className="text-xs font-medium line-clamp-2">{product.name}</span>
          </div>
        )}

        {/* Quick View Hover Overlay */}
        <div className="absolute inset-0 bg-slate-900/25 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetail(product);
            }}
            className="px-3.5 py-2 rounded-lg bg-white text-slate-900 font-semibold text-xs shadow-sm flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-sky-700" />
            <span>Fiche technique</span>
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Clean Unboxed Metadata */}
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mb-1.5 truncate">
            <span className="font-mono text-slate-600">{product.reference}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.brand}</span>
          </div>

          {/* Product Name */}
          <h3
            className="font-bold text-[15px] text-slate-900 line-clamp-2 leading-snug group-hover:text-sky-700 transition-colors cursor-pointer"
            onClick={() => onOpenDetail(product)}
            title={product.name}
          >
            {product.name}
          </h3>

          {/* Quiet Description */}
          <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
            {product.packaging || product.description}
          </p>
        </div>

        {/* Price, Availability & Actions */}
        <div className="mt-4 pt-3 border-t border-slate-100 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <span className="text-base font-extrabold text-slate-900 tabular-nums">
                {formatFCFA(product.price)}
              </span>
              <span className="text-[11px] text-slate-400 ml-1">HT</span>
            </div>

            <span
              className={`text-[11px] font-semibold whitespace-nowrap ${
                isOutOfStock
                  ? 'text-rose-700'
                  : isLowStock
                  ? 'text-amber-700'
                  : 'text-emerald-700'
              }`}
            >
              {isOutOfStock
                ? 'Rupture'
                : isLowStock
                ? `Stock limité (${product.stockQuantity})`
                : `En stock (${product.stockQuantity})`}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => addToCart(product, 1)}
              disabled={isOutOfStock}
              className={`py-2 px-3 rounded-lg font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                isOutOfStock
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-sky-700 hover:bg-sky-800 text-white'
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>{isOutOfStock ? 'Épuisé' : 'Ajouter'}</span>
            </button>

            <a
              href={`https://wa.me/${settings.whatsappRaw}?text=${encodeURIComponent(quickWhatsAppMessage)}`}
              target="_blank"
              rel="noreferrer"
              className="py-2 px-3 rounded-lg font-semibold text-xs bg-white hover:bg-emerald-50 text-emerald-700 border border-slate-200 hover:border-emerald-300 flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
              title="Commander rapidement ce produit sur WhatsApp"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* ADMIN ONLY CONTROLS: Visible strictly for venceslasrabe@gmail.com */}
          {isAdmin && (
            <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-[11px] font-medium text-slate-500">Gestion</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onEditProduct) {
                      onEditProduct(product);
                    } else {
                      onOpenDetail(product);
                    }
                  }}
                  className="px-2 py-1 rounded-md bg-slate-50 hover:bg-sky-50 text-sky-700 border border-slate-200 text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                  title="Modifier ce produit (Admin)"
                >
                  <Edit2 className="w-3 h-3" />
                  <span>Modifier</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (
                      confirm(
                        `Confirmez-vous la suppression définitive du produit "${product.name}" ?`
                      )
                    ) {
                      deleteProduct(product.id);
                    }
                  }}
                  className="px-2 py-1 rounded-md bg-slate-50 hover:bg-rose-50 text-rose-600 border border-slate-200 text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                  title="Supprimer ce produit (Admin)"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Supprimer</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
