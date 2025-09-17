import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import type { Product } from '../types';
import { getProductById } from '../api/productApi';
import { useCart } from '../hooks/useCart';
import Button from '../components/common/Button';
import NotFoundPage from './NotFoundPage';
import Spinner from '../components/common/Spinner';

/**
 * Page showing details for a single product.
 */
const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const loadProduct = async () => {
      if (productId) {
        try {
          const foundProduct = await getProductById(productId);
          setProduct(foundProduct);
        } catch (error) {
          console.error(`Failed to fetch product ${productId}`, error);
        } finally {
          setIsLoading(false);
        }
      } else {
        setIsLoading(false);
      }
    };
    loadProduct();
  }, [productId]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      alert(`${product.name} blev tilføjet til kurven!`);
    }
  };

  if (isLoading) {
    return <div className="flex justify-center py-20"><Spinner /></div>;
  }

  if (!product) {
    return <NotFoundPage />;
  }

  const isOutOfStock = product.stock === 0;

  return (
    <div className="bg-white p-8 rounded-lg shadow-xl">
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <img src={product.imageUrl} alt={product.name} className="w-full rounded-lg shadow-md" />
        </div>
        <div>
          <h1 className="text-4xl font-extrabold text-brand-dark font-sans mb-4">{product.name}</h1>
          <p className="text-gray-500 text-lg mb-4">{product.category}</p>
          <p className="text-4xl font-bold text-brand-dark mb-6">
            {product.price.toLocaleString('da-DK', { style: 'currency', currency: 'DKK' })}
          </p>
          <div className="mb-6">
            {isOutOfStock ? (
              <div className="flex items-center text-brand-red font-bold">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                Udsolgt
              </div>
            ) : (
              <div className="flex items-center text-brand-green font-bold">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                På lager ({product.stock} stk.)
              </div>
            )}
          </div>
          <p className="text-gray-700 leading-relaxed mb-8">{product.description}</p>
          <Button onClick={handleAddToCart} disabled={isOutOfStock}>
            {isOutOfStock ? 'Udsolgt' : 'Læg i kurv'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
