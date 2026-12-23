
const collections = [
  {
    title: "Mice & Mystics",
    subtitle: "A Tale of Adventure",
    description:
      "Tiny heroes, dangerous enemies, and a world full of adventure.",
    slug: "mice-and-mystics",
    theme: "fantasy",
    image:
      "https://placehold.co/900x650/51402f/f2dfbd?text=Mice+%26+Mystics",
    status: "Painting collection",
  },
  {
    title: "Scythe",
    subtitle: "The Rise of the Machines",
    description:
      "An alternate-history world of towering machines and rival factions.",
    slug: "scythe",
    theme: "industrial",
    image:
      "https://placehold.co/900x650/343b3c/e3c99a?text=Scythe",
    status: "Painting collection",
  },
];

export default function Home() {
  return (
    <main className="home">
      <nav className="navbar">
        <a href="/" className="brand">
          YZ <span>PAINTS THINGS</span>
        </a>
        <div className="nav-links">
          <a href="#collections">Collections</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">A MINIATURE PAINTING PORTFOLIO</p>
          <h1>
            Small worlds.
            <br />
            <em>Painted with care.</em>
          </h1>
          <p className="hero-description">
            A personal archive of painted miniatures, board games,
            and the little details that bring them to life.
          </p>
          <a href="#collections" className="primary-button">
            Explore Collections ↓
          </a>
        </div>
        <div className="hero-decoration">
          <div className="hero-art">
            <span>THE ART OF</span>
            <strong>MINIATURES</strong>
            <span>COLLECT · PAINT · DISPLAY</span>
          </div>
        </div>
      </section>

      <section id="collections" className="collections-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE GALLERY</p>
            <h2>My Collections</h2>
          </div>
          <p className="section-description">
            Every game has its own world. Here's a look at the ones
            I've been bringing to life.
          </p>
        </div>

        <div className="collection-grid">
          {collections.map((collection) => (
            <a
              href={`/collection/${collection.slug}`}
              className={`collection-card ${collection.theme}`}
              key={collection.slug}
            >
              <div className="collection-image">
                <img src={collection.image} alt={collection.title} />
                <span className="collection-status">
                  {collection.status}
                </span>
              </div>
              <div className="collection-info">
                <p className="eyebrow">{collection.subtitle}</p>
                <h3>{collection.title}</h3>
                <p>{collection.description}</p>
                <span className="collection-link">
                  View Collection ↗
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="about" className="about-section">
        <p className="eyebrow">BEHIND THE BRUSH</p>
        <h2>A hobby worth documenting.</h2>
        <p>
          This is my personal space to showcase the miniatures I paint,
          track my progress, and preserve the little worlds that come
          with the board games I enjoy.
        </p>
      </section>

      <footer className="footer">
        <span>YZ PAINTS THINGS</span>
        <span>A personal miniature painting portfolio.</span>
      </footer>
    </main>
  );
}
