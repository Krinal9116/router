import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart(){
  const { items, remove, updateQty, totals, clear } = useCart();
  return (
    <main className="container mx-auto py-8 px-4">
      <h1 className="text-xl font-semibold mb-4">Your Cart</h1>
      {items.length===0 ? (
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-600">Your cart is empty.</p>
          <Link to="/shop" className="inline-block mt-4 px-4 py-2 bg-black text-white rounded">Go to Shop</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 flex flex-col gap-4">
            {items.map(i=> (
              <div key={i.id} className="bg-white p-4 rounded shadow flex items-center gap-4">
                <img src={i.image} alt={i.title} className="w-24 h-24 object-cover rounded" />
                <div className="flex-1">
                  <h3 className="font-medium">{i.title}</h3>
                  <p className="text-sm text-gray-500">₹{i.price}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button onClick={()=>updateQty(i.id, i.qty-1)} className="px-2 py-1 border rounded">-</button>
                    <input className="w-16 text-center border rounded px-2 py-1" value={i.qty} onChange={e=>updateQty(i.id, Number(e.target.value)||1)} />
                    <button onClick={()=>updateQty(i.id, i.qty+1)} className="px-2 py-1 border rounded">+</button>
                    <button onClick={()=>remove(i.id)} className="px-3 py-1 border rounded ml-2">Remove</button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">₹{i.price * i.qty}</p>
                </div>
              </div>
            ))}
            <button onClick={clear} className="px-3 py-2 border rounded w-max">Clear Cart</button>
          </div>

          <aside className="bg-white p-4 rounded shadow">
            <h2 className="font-semibold mb-3">Summary</h2>
            <div className="text-sm space-y-2">
              <div className="flex justify-between"><span>Subtotal</span><span>₹{totals.subtotal}</span></div>
              <div className="flex justify-between"><span>GST (18%)</span><span>₹{totals.gst}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>{totals.shipping===0? 'Free' : '₹'+totals.shipping}</span></div>
              <div className="flex justify-between font-semibold border-t pt-2"><span>Total</span><span>₹{totals.total}</span></div>
            </div>
            <Link to="/checkout" className="block mt-4 px-4 py-2 bg-black text-white rounded text-center">Checkout</Link>
          </aside>
        </div>
      )}
    </main>
  );
}
