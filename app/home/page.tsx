const inventory = [
  {
    name: "Wireless keyboard",
    sku: "KB-2048",
    category: "Accessories",
    quantity: "248",
    status: "In stock",
  },
  {
    name: "Desk lamp, graphite",
    sku: "DL-1180",
    category: "Workspace",
    quantity: "86",
    status: "In stock",
  },
  {
    name: "Notebook set",
    sku: "NB-3205",
    category: "Stationery",
    quantity: "14",
    status: "Low stock",
  },
];

export default function Homepage() {
  return (
    <main className="home-page">
      <header className="home-header">
        <a className="home-brand" href="/" aria-label="Stockroom home">
          <span className="home-brand-mark" aria-hidden="true">
            S
          </span>
          <span>stockroom</span>
        </a>
        <nav className="home-navigation" aria-label="Main navigation">
          <a className="home-active-nav" href="/home">
            Overview
          </a>
          <a href="/inventory">Inventory</a>
          <a href="/orders">Orders</a>
        </nav>
        <div className="home-account">
          <span className="home-account-name">Jordan Morgan</span>
          <span className="home-avatar" aria-hidden="true">
            JM
          </span>
        </div>
      </header>

      <section className="home-content" aria-labelledby="welcome-title">
        <div className="home-welcome-row">
          <div>
            <p className="home-eyebrow">MONDAY, JUNE 12</p>
            <h1 id="welcome-title">Good morning, Jordan</h1>
            <p className="home-subtitle">
              Here’s the latest on your inventory.
            </p>
          </div>
          <button className="home-add-button" type="button">
            <span aria-hidden="true">+</span> Add item
          </button>
        </div>

        <div className="home-metrics" aria-label="Inventory summary">
          <article className="home-metric">
            <span className="home-metric-label">Total items</span>
            <strong>1,284</strong>
            <span className="home-metric-note">Across 8 categories</span>
          </article>
          <article className="home-metric">
            <span className="home-metric-label">Low stock</span>
            <strong>12</strong>
            <span className="home-metric-note">Items need replenishing</span>
          </article>
          <article className="home-metric">
            <span className="home-metric-label">Open orders</span>
            <strong>7</strong>
            <span className="home-metric-note">Awaiting fulfillment</span>
          </article>
        </div>

        <section
          className="home-inventory-section"
          aria-labelledby="inventory-title"
        >
          <div className="home-section-heading">
            <div>
              <h2 id="inventory-title">Recent inventory</h2>
              <p>A quick look at your most recently updated items.</p>
            </div>
            <a href="/inventory" className="home-view-all">
              View inventory <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="home-table-wrap">
            <table className="home-table">
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">SKU</th>
                  <th scope="col">Category</th>
                  <th scope="col">Quantity</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((item) => (
                  <tr key={item.sku}>
                    <td className="home-item-name">{item.name}</td>
                    <td>{item.sku}</td>
                    <td>{item.category}</td>
                    <td className="home-quantity">{item.quantity}</td>
                    <td>
                      <span
                        className={
                          item.status === "Low stock"
                            ? "home-low-status"
                            : "home-good-status"
                        }
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="home-footer">
          Inventory management, made straightforward.
        </footer>
      </section>
    </main>
  );
}
