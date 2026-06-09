import { Calendar } from 'lucide-react';
import { Button } from './Button';
import './TicketCard.css';

export function TicketCard({ title, imageUrl, description, duration }) {
  return (
    <div className="ticket-card glass-panel">
      <div className="ticket-image">
        <img src={imageUrl} alt={title} />
      </div>
      <div className="ticket-content">
        <h3>{title}</h3>
        <p className="ticket-desc">{description}</p>
        <div className="ticket-meta">
          <Calendar size={16} />
          <span>{duration}</span>
        </div>
        <div className="ticket-actions">
          <select className="date-picker">
            <option>Hoje, 19:00</option>
            <option>Amanhã, 20:30</option>
            <option>Sábado, 18:00</option>
          </select>
          <Button variant="primary">Comprar Ingressos</Button>
        </div>
      </div>
    </div>
  );
}
