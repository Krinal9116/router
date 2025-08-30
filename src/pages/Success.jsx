import React from 'react';
import { Link } from 'react-router-dom';

export default function Success(){
  return (
    <main className="container mx-auto py-16 px-4 text-center">
      <div className="bg-white p-8 rounded shadow max-w-lg mx-auto">
        <h1 className="text-2xl font-semibold">🎉 Order Placed!</h1>
        <p className="mt-2 text-gray-600">Thank you for shopping. We will email your receipt shortly.</p>
        <Link to="/shop" className="inline-block mt-4 px-4 py-2 bg-black text-white rounded">Continue Shopping</Link>
      </div>
    </main>
  );
}
