import React, { useState, useEffect } from 'react';
import ProductList from '../components/shop/ProductList';
import { getProducts } from '../api/productApi';
import type { Product } from '../types';
import Spinner from '../components/common/Spinner';

/**
 * The main webshop page, displaying all products.
 */
const ShopPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products", error);
        // In a real app, you might set an error state here and show a message
      } finally {
        setIsLoading(false);
      }
    };
    loadProducts();
  }, []);

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-brand-dark font-sans mb-4">Webshop</h1>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Find alt hvad du behøver for at starte dit bugtalereventyr. Fra håndlavede dukker til professionelt udstyr.
        </p>
      </div>
      {isLoading ? <Spinner /> : <ProductList products={products} />}
    </div>
  );
};

export default ShopPage;
