import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { add } = useCart();
  return (
    <div className="bg-white rounded-lg shadow p-3">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} className="h-44 w-full object-cover rounded" />
      </Link>
      <div className="mt-3 flex items-start justify-between">
        <div>
          <h3 className="font-medium">{product.title}</h3>
          <p className="text-sm text-gray-500">₹{product.price}</p>
        </div>
        <div className="text-xs bg-gray-100 px-2 py-1 rounded">⭐ {product.rating}</div>
      </div>
      <div className="mt-3 flex gap-2">
        <button onClick={()=>add(product,1)} className="px-3 py-1 border rounded">Add</button>
        <Link to={`/product/${product.id}`} className="px-3 py-1 rounded bg-black text-white">View</Link>
      </div>
    </div>
  );
}
