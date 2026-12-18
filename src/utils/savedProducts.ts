const SAVED_PRODUCTS_KEY = 'quantum_dairy_saved_products_v1';

export const readSavedProductIds = (): string[] | null => {
  try {
    const savedProducts = localStorage.getItem(SAVED_PRODUCTS_KEY);
    if (savedProducts === null) return null;

    const parsed: unknown = JSON.parse(savedProducts);
    if (Array.isArray(parsed) && parsed.every((id): id is string => typeof id === 'string')) {
      return parsed;
    }

    console.error('Saved products data is invalid.');
    return [];
  } catch (error) {
    console.error('Failed to load saved products', error);
    return null;
  }
};

export const writeSavedProductIds = (productIds: string[]): void => {
  try {
    localStorage.setItem(SAVED_PRODUCTS_KEY, JSON.stringify(productIds));
  } catch (error) {
    console.error('Failed to save products', error);
  }
};
