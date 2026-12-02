import heroHospitalTeamImg from './images/hero_hospital_team_1796243645665.jpg';
import teamPharmacistImg from './images/team_pharmacist_brazzaville_1796243646118.jpg';
import productSurgicalImg from './images/product_surgical_kit_1796243645876.jpg';
import productDiagnosticImg from './images/product_diagnostic_devices_1796243645524.jpg';
import productRespiratoryImg from './images/product_respiratory_oxygen_1796243646297.jpg';
import productConsumablesImg from './images/product_medical_consumables_1796243647653.jpg';
import { Product } from '../types';

export const CATALOG_IMAGES = {
  heroTeam: heroHospitalTeamImg,
  logisticsTeam: teamPharmacistImg,
  surgical: productSurgicalImg,
  diagnostic: productDiagnosticImg,
  respiratory: productRespiratoryImg,
  consumables: productConsumablesImg,
};

export const getFallbackImageForCategory = (category: string = ''): string => {
  const c = category.toLowerCase();
  if (c.includes('chirurg')) return CATALOG_IMAGES.surgical;
  if (c.includes('diagnos')) return CATALOG_IMAGES.diagnostic;
  if (c.includes('respir') || c.includes('équipement') || c.includes('equipement')) {
    return CATALOG_IMAGES.respiratory;
  }
  return CATALOG_IMAGES.consumables;
};

/**
 * Replaces legacy external Unsplash URLs (from older cached localStorage/Firestore seeds)
 * with verified local commercial product photography while preserving custom user uploads.
 */
export const sanitizeProductImages = (product: Product): Product => {
  if (!product.images || product.images.length === 0) {
    return {
      ...product,
      images: [getFallbackImageForCategory(product.category)],
    };
  }

  const cleanedImages = product.images.map((img) => {
    if (!img || img.includes('images.unsplash.com') || img.includes('placeholder')) {
      return getFallbackImageForCategory(product.category);
    }
    return img;
  });

  return {
    ...product,
    images: cleanedImages,
  };
};
