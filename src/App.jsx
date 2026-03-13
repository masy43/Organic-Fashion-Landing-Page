function App() {
  return (
    <main className="page">
      <header className="topbar">
        <p className="brand">Really Great Site</p>
        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#shop">Shop</a>
          <a href="#blog">Blog</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero-stage">
        <div className="visual" aria-hidden="true">
          <div className="bg-text">
            <span>FA</span>
            <span>SH</span>
            <span>ION</span>
          </div>
          <img
            className="leaf-branch-image"
            src="/leaf-branch.png"
            alt=""
            loading="eager"
          />
        </div>

        <div className="copy">
          <h1>Organic Fashion</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam porta
            laoreet enim, sit amet cursus neque vulputate ac. Fusce sem ante,
            mollis vitae mollis eu, cursus at elit. Integer lobortis et diam a
            sodales. Quisque semper purus leo, sed convallis turpis mollis
            quis..
          </p>
          <button type="button">Shop Now</button>
        </div>
      </section>
    </main>
  );
}

export default App;
