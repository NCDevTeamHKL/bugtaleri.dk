import { MOCK_PRODUCTS } from '../constants';
import type { Product } from '../types';

/**
 * Simulates fetching all products from an API.
 */
export const getProducts = (): Promise<Product[]> => {
  console.log('API Call: Fetching all products...');
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('API Response: Products received.');
      resolve(MOCK_PRODUCTS);
    }, 500); // 500ms delay to simulate network
  });
};

/**
 * Simulates fetching a single product by its ID from an API.
 */
export const getProductById = (id: string): Promise<Product | undefined> => {
  console.log(`API Call: Fetching product with id ${id}...`);
  return new Promise(resolve => {
    setTimeout(() => {
      const product = MOCK_PRODUCTS.find(p => p.id === id);
      console.log('API Response: Product received.', product);
      resolve(product);
    }, 500);
  });
};
