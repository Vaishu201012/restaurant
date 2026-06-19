import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <div className="hero-text">
          <span className="eyebrow">Trattoria · Est. 2014</span>
          <h1>Slow food, fast tables.</h1>
          <p>
            Bella Cucina brings rustic Italian cooking to your neighborhood —
            wood-fired mains, handmade pasta, and a wine list that never apologizes.
          </p>
          <div className="hero-actions">
            <Link to="/reservations" className="btn-primary">Reserve a Table</Link>
            <Link to="/menu" className="btn-secondary">View Menu</Link>
          </div>
        </div>
      </section>

      <section className="highlights">
        <div className="highlight-card">
          <h3>🍝 Handmade Pasta</h3>
          <p>Rolled fresh every morning by our kitchen team.</p>
        </div>
        <div className="highlight-card">
          <h3>🔥 Wood-Fired Oven</h3>
          <p>Imported from Naples, fired with oak since day one.</p>
        </div>
        <div className="highlight-card">
          <h3>🍷 Curated Wines</h3>
          <p>Small-batch Italian labels you won't find elsewhere.</p>
        </div>
      </section>
    </div>
  );
}
