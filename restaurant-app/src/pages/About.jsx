export default function About() {
  return (
    <div className="page">
      <h1>Our Story</h1>
      <p>
        Bella Cucina opened in 2014 with one goal: cook the way our grandmothers did,
        without cutting corners. Every sauce is simmered for hours, every loaf of
        bread is baked in-house, and every guest leaves a little fuller and a
        little happier.
      </p>
      <div className="about-grid">
        <div className="about-card">
          <h3>Our Kitchen</h3>
          <p>Led by Chef Marco Bellini, our kitchen blends classic Northern
            Italian technique with seasonal, locally-sourced ingredients.</p>
        </div>
        <div className="about-card">
          <h3>Our Space</h3>
          <p>A warm dining room with exposed brick, communal tables, and a
            view straight into the wood-fired oven.</p>
        </div>
        <div className="about-card">
          <h3>Our Promise</h3>
          <p>No shortcuts, no frozen pasta, no compromise — just honest
            Italian cooking served with care.</p>
        </div>
      </div>
    </div>
  );
}
