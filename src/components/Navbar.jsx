import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { items } = useCart();
  const count = items.reduce((s, i) => s + i.qty, 0);
  return (
    <header className="sticky top-0 z-50 bg-white/95 border-b">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <Link to="/" className="text-2xl font-bold">Online<span className="text-red-600">shop</span></Link>
        <nav className="flex items-center gap-3">
          <NavLink to="/" className={({isActive})=> isActive ? 'px-3 py-1 rounded bg-black text-white' : 'px-3 py-1 rounded hover:bg-gray-100'}>Home</NavLink>
          <NavLink to="/shop" className={({isActive})=> isActive ? 'px-3 py-1 rounded bg-black text-white' : 'px-3 py-1 rounded hover:bg-gray-100'}>Shop</NavLink>
          <NavLink to="/cart" className="relative px-3 py-1 rounded hover:bg-gray-100">
            Cart
            {count>0 && <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 grid place-items-center rounded-full">{count}</span>}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
