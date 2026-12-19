import Link from "next/link";

export default function Home() {
  return (
    <main className="inventory-page">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Stockroom home">
          <span className="brand-mark" aria-hidden="true">
            I
          </span>
          <span>Inventory Managemet System</span>
        </a>
        <a className="signin-link" href="/signin">
          Sign in <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> INVENTORY, IN CONTROL
          </p>
          <h1 id="hero-title">
            Know what you have.
            <br />
            <span>Move with confidence.</span>
          </h1>
          <p className="hero-description">
            A clearer view of your stock, your orders, and what needs attention
            — all in one straightforward workspace.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/signin">
              Sign in <span aria-hidden="true">→</span>
            </Link>
            <a className="button button-secondary" href="#about">
              Learn more <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="quiet-note">
            One reliable view of your entire inventory.
          </p>
        </div>

        <div className="preview-frame" aria-label="inventory dashboard">
          <div className="preview-topbar">
            <div className="preview-brand">
              <span className="preview-brand-mark">S</span> Stockroom
            </div>
            <span className="preview-avatar">JM</span>
          </div>
          <div className="preview-content">
            <div className="preview-heading">
              <div>
                <span className="preview-kicker">OVERVIEW</span>
                <h2>Good morning, Jordan</h2>
              </div>
              <span className="date-chip">Today, 12 June</span>
            </div>
            <div className="metric-row">
              <div className="metric-card">
                <span>Total items</span>
                <strong>1,284</strong>
                <small>Across 8 categories</small>
              </div>
              <div className="metric-card">
                <span>Needs attention</span>
                <strong>
                  12 <i>items</i>
                </strong>
                <small className="attention-copy">Below reorder point</small>
              </div>
            </div>
            <div className="stock-panel">
              <div className="stock-title">
                <strong>Recent stock</strong>
                <span>
                  View all <b aria-hidden="true">→</b>
                </span>
              </div>
              <div className="stock-head">
                <span>ITEM</span>
                <span>SKU</span>
                <span>ON HAND</span>
              </div>
              <div className="stock-line">
                <span>
                  <i className="product-swatch swatch-blue" />
                  Wireless keyboard
                </span>
                <span>KB-2048</span>
                <b>248</b>
              </div>
              <div className="stock-line">
                <span>
                  <i className="product-swatch swatch-sand" />
                  Desk lamp, graphite
                </span>
                <span>DL-1180</span>
                <b>86</b>
              </div>
              <div className="stock-line">
                <span>
                  <i className="product-swatch swatch-green" />
                  Notebook set
                </span>
                <span>NB-3205</span>
                <b>
                  14 <em>Low</em>
                </b>
              </div>
            </div>
            <div className="preview-footer">
              <span className="status-dot" /> All locations synced{" "}
              <span>Updated just now</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="page-footer" id="about">
        <span>Inventory management, made straightforward.</span>
        <span>Built for the work behind every order.</span>
      </footer>
    </main>
  );
}
