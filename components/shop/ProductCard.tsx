import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types';

interface ProductCardProps {
  product: Product;
}

/**
 * A card component that displays a summary of a product.
 */
const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
      <Link to={`/shop/${product.id}`}>
        <div className="relative">
            <img className="w-full h-56 object-cover" src={product.imageUrl} alt={product.name} />
            {product.stock === 0 && (
                <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-bl-lg">UDSOLGT</div>
            )}
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold font-sans text-brand-dark mb-2">{product.name}</h3>
          <p className="text-gray-500 mb-4">{product.category}</p>
          <p className="text-2xl font-bold text-brand-dark">
            {product.price.toLocaleString('da-DK', { style: 'currency', currency: 'DKK' })}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;