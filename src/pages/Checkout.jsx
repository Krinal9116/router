import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Checkout(){
  const { items, totals, clear } = useCart();
  const nav = useNavigate();
  const [form, setForm] = useState({ name:'', email:'', phone:'', address:'', city:'', pincode:''});
  const onChange = e => setForm({...form, [e.target.name]: e.target.value});
  const canSubmit = items.length>0 && form.name && form.email && form.phone && form.address && form.city && form.pincode;
  const submit = e => { e.preventDefault(); if(!canSubmit) return; clear(); nav('/success'); };

  return (
    <main className="container mx-auto py-8 px-4 grid md:grid-cols-3 gap-6">
      <form onSubmit={submit} className="md:col-span-2 bg-white p-6 rounded shadow">
        <h1 className="text-xl font-semibold mb-4">Checkout</h1>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><label className="block text-sm">Full Name</label><input name="name" value={form.name} onChange={onChange} className="border rounded px-3 py-2 w-full" required/></div>
          <div><label className="block text-sm">Email</label><input name="email" type="email" value={form.email} onChange={onChange} className="border rounded px-3 py-2 w-full" required/></div>
          <div><label className="block text-sm">Phone</label><input name="phone" value={form.phone} onChange={onChange} className="border rounded px-3 py-2 w-full" required/></div>
          <div><label className="block text-sm">City</label><input name="city" value={form.city} onChange={onChange} className="border rounded px-3 py-2 w-full" required/></div>
          <div className="sm:col-span-2"><label className="block text-sm">Address</label><input name="address" value={form.address} onChange={onChange} className="border rounded px-3 py-2 w-full" required/></div>
          <div><label className="block text-sm">Pincode</label><input name="pincode" value={form.pincode} onChange={onChange} className="border rounded px-3 py-2 w-full" required/></div>
        </div>
        <button disabled={!canSubmit} className="mt-4 px-4 py-2 bg-black text-white rounded">Place Order</button>
      </form>

      <aside className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-3">Order Summary</h2>
        <div className="text-sm space-y-2">
          <div className="flex justify-between"><span>Items</span><span>{items.reduce((s,i)=>s+i.qty,0)}</span></div>
          <div className="flex justify-between"><span>Subtotal</span><span>₹{totals.subtotal}</span></div>
          <div className="flex justify-between"><span>GST (18%)</span><span>₹{totals.gst}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>{totals.shipping===0? 'Free' : '₹'+totals.shipping}</span></div>
          <div className="flex justify-between font-semibold border-t pt-2"><span>Total</span><span>₹{totals.total}</span></div>
        </div>
      </aside>
    </main>
  );
}
