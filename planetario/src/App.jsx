import { useState } from 'react';
import { Button } from './components/Button';
import { Header } from './components/Header';
import { TicketCard } from './components/TicketCard';
import { ProductCard } from './components/ProductCard';
import { FloatingCart } from './components/FloatingCart';
import './App.css';

function App() {
  const [cartItems] = useState(2); // Mock: Carrinho com 2 itens

  return (
    <>
      <Header />
      <main>
        {/* HERO SECTION */}
        <section className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">
              <span className="text-gradient">Explore the</span> Cosmos
            </h1>
            <p className="hero-subtitle">
              Embarque em uma jornada inesquecível pelas estrelas. Reserve sua sessão no domo e leve o universo para casa.
            </p>
            <div className="hero-actions">
              <Button variant="primary" onClick={() => document.getElementById('attractions').scrollIntoView({behavior: 'smooth'})}>
                Agendar Visita
              </Button>
              <Button variant="ghost" onClick={() => document.getElementById('store').scrollIntoView({behavior: 'smooth'})}>
                Ver Loja
              </Button>
            </div>
          </div>
        </section>

        {/* ATTRACTIONS SECTION */}
        <section id="attractions" className="section container">
          <h2 className="section-title">Sessões em Destaque</h2>
          <div className="attractions-grid">
            <TicketCard 
              title="Jornada para Marte"
              description="Acompanhe a saga da humanidade para pisar no planeta vermelho, com imagens reais capturadas pela NASA."
              duration="45 Minutos"
              imageUrl="https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            />
            <TicketCard 
              title="Constelações de Inverno"
              description="Uma viagem guiada pelas estrelas mais brilhantes do céu de inverno e as mitologias por trás delas."
              duration="60 Minutos"
              imageUrl="https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            />
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="section about-section">
          <div className="container about-content">
            <div className="about-image">
              <img 
                src="https://images.unsplash.com/photo-1543722530-d2c3201371e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Observatório" 
              />
            </div>
            <div className="about-text">
              <h2>Tecnologia de Outro Mundo</h2>
              <p>
                Nosso projetor ótico-mecânico Zeiss de última geração garante que cada estrela projetada no domo de 18 metros seja idêntica à que você veria nas melhores noites de observação.
              </p>
              <p>
                Venha aprender astronomia de maneira imersiva. Nossos programas educacionais são projetados para inspirar mentes curiosas de todas as idades a olharem para cima.
              </p>
              <br/>
              <Button variant="ghost">Conheça Nossos Programas</Button>
            </div>
          </div>
        </section>

        {/* STELLAR STORE SECTION */}
        <section id="store" className="section container">
          <h2 className="section-title">Stellar Store</h2>
          <div className="store-grid">
            <ProductCard 
              name="NASA Wormhole Tee - Black"
              price="R$ 129,90"
              imageUrl="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            />
            <ProductCard 
              name="Telescópio Horizon-1"
              price="R$ 8.490,00"
              imageUrl="https://images.unsplash.com/photo-1583344697394-0cf7fbc826bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            />
            <ProductCard 
              name="Caneca Apollo 11"
              price="R$ 59,90"
              imageUrl="https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            />
            <ProductCard 
              name="Poster Mapa Astral"
              price="R$ 89,90"
              imageUrl="https://images.unsplash.com/photo-1544965850-6f8a677bc5de?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
            />
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-content">
          <div className="footer-brand">
            <h3>ASTRO</h3>
            <p>Seu portal para o infinito.</p>
            <p>Complexo Cultural, Edifício Orbital</p>
          </div>
          <div className="footer-links">
            <h4>Visitação</h4>
            <ul>
              <li><a href="#">Horários e Preços</a></li>
              <li><a href="#">Como Chegar</a></li>
              <li><a href="#">Regras de Visitação</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Social</h4>
            <ul>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">X (Twitter)</a></li>
              <li><a href="#">YouTube</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} Planetário ASTRO. Todos os direitos reservados.
        </div>
      </footer>

      {/* FLOATING CART */}
      <FloatingCart itemsCount={cartItems} />
    </>
  );
}

export default App;
