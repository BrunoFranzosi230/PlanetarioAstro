import { ShoppingBag } from 'lucide-react';
import './FloatingCart.css';

export function FloatingCart({ itemsCount = 0 }) {
  if (itemsCount === 0) return null;

  return (
    <div className="floating-cart glass-panel">
      <ShoppingBag size={24} color="#ffffff" />
      <span className="cart-badge">{itemsCount}</span>
    </div>
  );
}
