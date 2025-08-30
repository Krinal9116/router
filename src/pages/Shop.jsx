import React, { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function Shop(){
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const categories = useMemo(()=>['All', ...Array.from(new Set(products.map(p=>p.category)))], []);
  const filtered = useMemo(()=> products.filter(p=> (category==='All' || p.category===category) && (p.title.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()))), [query, category]);

  return (
    <main className="container mx-auto py-8 px-4">
      <div className="flex items-center justify-between gap-4 mb-6">
        <input className="border rounded px-3 py-2 w-full max-w-md" placeholder="Search products..." value={query} onChange={e=>setQuery(e.target.value)} />
        <select className="border rounded px-3 py-2" value={category} onChange={e=>setCategory(e.target.value)}>
          {categories.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {filtered.map(p=> <ProductCard key={p.id} product={p} />)}
        {filtered.length===0 && <p className="text-gray-600">No products found.</p>}
      </div>
    </main>
  );
}
