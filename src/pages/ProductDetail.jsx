import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetail(){
  const { id } = useParams();
  const nav = useNavigate();
  const product = products.find(p => p.id === id);
  const { add } = useCart();
  if(!product) return <div className="container mx-auto p-8">Product not found.</div>;

  return (
    <main className="container mx-auto py-8 px-4 grid md:grid-cols-2 gap-6">
      <img src={product.image} alt={product.title} className="w-full rounded" />
      <div>
        <h1 className="text-2xl font-semibold">{product.title}</h1>
        <p className="mt-2 text-gray-600">{product.description}</p>
        <p className="mt-4 text-2xl font-bold">₹{product.price}</p>
        <div className="mt-4 flex gap-3">
          <button className="px-4 py-2 bg-black text-white rounded" onClick={()=>add(product,1)}>Add to Cart</button>
          <button className="px-4 py-2 border rounded" onClick={()=>{add(product,1); nav('/cart')}}>Buy Now</button>
        </div>
      </div>
    </main>
  );
}
