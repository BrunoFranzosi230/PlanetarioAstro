import { ShoppingCart } from 'lucide-react';
import { Button } from './Button';
import './ProductCard.css';

export function ProductCard({ name, price, imageUrl }) {
  return (
    <div className="product-card glass-panel">
      <div className="product-image">
        <img src={imageUrl} alt={name} />
      </div>
      <div className="product-info">
        <h4>{name}</h4>
        <p className="product-price">{price}</p>
        <Button variant="ghost" className="add-to-cart-btn">
          <ShoppingCart size={18} />
          <span>Adicionar</span>
        </Button>
      </div>
    </div>
  );
}
