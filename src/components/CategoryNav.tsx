import React from 'react';
import {
  Bandage,
  Scissors,
  Activity,
  Stethoscope,
  Wind,
  ShieldCheck,
  Layers,
  FolderOpen,
  Plus,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface CategoryNavProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onOpenAddCategory?: () => void;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({
  selectedCategory,
  onSelectCategory,
  onOpenAddCategory,
}) => {
  const { categories, products, isAdmin } = useStore();

  const getIcon = (name: string) => {
    switch (name) {
      case 'Bandage':
        return <Bandage className="w-3.5 h-3.5" />;
      case 'Scissors':
        return <Scissors className="w-3.5 h-3.5" />;
      case 'Activity':
        return <Activity className="w-3.5 h-3.5" />;
      case 'Stethoscope':
        return <Stethoscope className="w-3.5 h-3.5" />;
      case 'Wind':
        return <Wind className="w-3.5 h-3.5" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-3.5 h-3.5" />;
      default:
        return <FolderOpen className="w-3.5 h-3.5" />;
    }
  };

  const getProductCount = (categoryName: string) => {
    if (categoryName === 'ALL') return products.length;
    return products.filter((p) => p.category === categoryName).length;
  };

  return (
    <div className="py-3 border-b border-slate-200 bg-white sticky top-[136px] lg:top-[91px] z-30 no-print">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5 scrollbar-none">
          <button
            onClick={() => onSelectCategory('ALL')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors shrink-0 cursor-pointer whitespace-nowrap ${
              selectedCategory === 'ALL'
                ? 'bg-sky-700 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Tous ({getProductCount('ALL')})</span>
          </button>

          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.name;
            const count = getProductCount(cat.name);

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.name)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors shrink-0 cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-sky-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900'
                }`}
              >
                {getIcon(cat.iconName)}
                <span>
                  {cat.name} ({count})
                </span>
              </button>
            );
          })}

          {isAdmin && onOpenAddCategory && (
            <button
              onClick={onOpenAddCategory}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors shrink-0 cursor-pointer bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 whitespace-nowrap"
              title="Ajouter une nouvelle catégorie (Admin)"
            >
              <Plus className="w-3.5 h-3.5 text-amber-700" />
              <span>Catégorie</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
