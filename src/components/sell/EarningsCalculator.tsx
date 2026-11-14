'use client';

import { useState } from 'react';
import { Calculator, TrendingUp } from 'lucide-react';

// Vendors keep 80–85% of each sale (AfriWear's commission is 15–20%).
const KEEP_LOW = 0.8;
const KEEP_HIGH = 0.85;

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

export default function EarningsCalculator() {
  const [price, setPrice] = useState(120);
  const [pieces, setPieces] = useState(10);

  const perLow = price * KEEP_LOW;
  const perHigh = price * KEEP_HIGH;

  return (
    <div className="bg-surface-container-lowest rounded-lg p-space-md sm:p-space-lg shadow-md flex flex-col gap-space-lg">
      <div>
        <div className="flex items-center justify-between mb-space-sm">
          <label htmlFor="calc-price" className="font-label-md text-label-md text-on-surface uppercase tracking-wider">
            Price of one piece (USD)
          </label>
          <span className="px-3 py-1 rounded-full bg-primary-fixed text-primary font-label-lg text-label-lg">{usd(price)}</span>
        </div>
        <input
          id="calc-price"
          type="range"
          min={30}
          max={500}
          step={5}
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="w-full accent-primary cursor-pointer"
        />
        <div className="flex justify-between font-label-sm text-label-sm text-outline mt-1">
          <span>$30</span>
          <span>$500</span>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-space-sm">
          <label htmlFor="calc-pieces" className="font-label-md text-label-md text-on-surface uppercase tracking-wider">
            Pieces sold per month
          </label>
          <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-lg text-label-lg">{pieces}</span>
        </div>
        <input
          id="calc-pieces"
          type="range"
          min={1}
          max={50}
          value={pieces}
          onChange={(e) => setPieces(Number(e.target.value))}
          className="w-full accent-primary cursor-pointer"
        />
        <div className="flex justify-between font-label-sm text-label-sm text-outline mt-1">
          <span>1</span>
          <span>50</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
        <div className="p-space-md rounded bg-surface-container-low">
          <span className="flex items-center gap-1.5 font-label-sm text-label-sm text-primary uppercase tracking-wider">
            <Calculator size={15} /> You keep per piece
          </span>
          <p className="font-headline-lg text-headline-lg text-on-surface mt-1" aria-live="polite">
            {usd(perLow)}–{usd(perHigh)}
          </p>
          <p className="font-body-sm text-body-sm text-on-surface-variant">80–85% of {usd(price)}</p>
        </div>
        <div className="p-space-md rounded bg-surface-container-low">
          <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider">AfriWear&apos;s share</span>
          <p className="font-headline-lg text-headline-lg text-on-surface-variant mt-1">
            {usd(price - perHigh)}–{usd(price - perLow)}
          </p>
          <p className="font-body-sm text-body-sm text-on-surface-variant">15–20% per sale</p>
        </div>
      </div>

      <div className="p-space-md rounded bg-inverse-surface text-inverse-on-surface flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
        <span className="flex items-center gap-2 font-label-md text-label-md text-secondary-fixed uppercase tracking-wider">
          <TrendingUp size={18} /> Estimated monthly earnings
        </span>
        <span className="font-headline-lg text-headline-lg text-secondary-container" aria-live="polite">
          {usd(perLow * pieces)}–{usd(perHigh * pieces)}
        </span>
      </div>
      <p className="font-body-sm text-body-sm text-outline -mt-space-sm">
        An estimate only. Your exact commission is agreed with you when you join.
      </p>
    </div>
  );
}
