import { Check, Truck } from 'lucide-react';
import { money } from '../data/catalog.js';
import {
  FREE_SHIPPING_THRESHOLD,
  shippingRemaining,
} from '../data/commerce.js';

export function ShippingProgress({ subtotal, compact = false }) {
  const remaining = shippingRemaining(subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className={`shipping-progress${compact ? ' compact' : ''}`}>
      <div className="shipping-progress-copy" aria-live="polite">
        {remaining ? <Truck size={16} aria-hidden="true" /> : <Check size={16} aria-hidden="true" />}
        <span>
          {remaining
            ? <>Ti mancano <strong>{money(remaining)}</strong> per la spedizione protetta gratuita.</>
            : <strong>Hai ottenuto la spedizione protetta gratuita.</strong>}
        </span>
      </div>
      <div
        className="shipping-progress-track"
        role="progressbar"
        aria-label="Avanzamento verso la spedizione gratuita"
        aria-valuemin="0"
        aria-valuemax={FREE_SHIPPING_THRESHOLD}
        aria-valuenow={Math.min(subtotal, FREE_SHIPPING_THRESHOLD)}
      >
        <span style={{ width: `${progress}%` }} />
      </div>
      {!compact ? <small>Spedizione gratuita da {money(FREE_SHIPPING_THRESHOLD)}</small> : null}
    </div>
  );
}

