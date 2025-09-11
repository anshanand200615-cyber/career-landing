'use client';
import { useState } from 'react';
import { startCheckout } from '../../lib/razorpay';

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);

  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold mb-6">Pricing</h1>

      <div className="flex justify-center mb-6">
        <button
          onClick={() => setYearly(false)}
          className={`px-4 py-2 rounded-l ${!yearly ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
        >
          Monthly
        </button>
        <button
          onClick={() => setYearly(true)}
          className={`px-4 py-2 rounded-r ${yearly ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
        >
          Yearly
        </button>
      </div>

      <div className="max-w-md mx-auto border rounded p-6">
        <h2 className="text-xl font-semibold mb-2">Pro Plan</h2>
        <p className="mb-4">{yearly ? '$99/year' : '$10/month'}</p>
        <button
          onClick={() => startCheckout(yearly ? 'yearly' : 'monthly')}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Subscribe
        </button>
      </div>
    </div>
  );
}
