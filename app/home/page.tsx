import Image from "next/image";
import styles from "./homepage.module.css";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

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

export default async function Homepage() {
  const session = await auth();

  if (!session?.user) redirect("/signin");

  const userName = session.user.name;
  const userNameChar = userName?.split(" ");

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a className={styles.brand} href="/" aria-label="Stockroom home">
          <span className={styles.brandMark} aria-hidden="true">
            S
          </span>
          <span>stockroom</span>
        </a>
        <nav className={styles.navigation} aria-label="Main navigation">
          <a className={styles.activeNav} href="/home">
            Overview
          </a>
          <a href="/inventory">Inventory</a>
          <a href="/orders">Orders</a>
        </nav>
        <div className={styles.account}>
          <span className={styles.accountName}>{session?.user?.name}</span>
          <span className={styles.avatar} aria-hidden="true">
            {session.user.image ? (
              <img
                src={session.user.image}
                alt={session?.user?.name?.[0]}
                className="rounded-full"
              />
            ) : (
              (userNameChar?.[0]?.[0] ?? "")
            )}
          </span>
        </div>
      </header>

      <section className={styles.content} aria-labelledby="welcome-title">
        <div className={styles.welcomeRow}>
          <div>
            <p className={styles.eyebrow}>MONDAY, JUNE 12</p>
            <h1 id="welcome-title">
              Good morning, {userNameChar && userNameChar[0]}
            </h1>
            <p className={styles.subtitle}>
              Here’s the latest on your inventory.
            </p>
          </div>
          <button className={styles.addButton} type="button">
            <span aria-hidden="true">+</span> Add item
          </button>
        </div>

        <div className={styles.metrics} aria-label="Inventory summary">
          <article className={styles.metric}>
            <span className={styles.metricLabel}>Total items</span>
            <strong>1,284</strong>
            <span className={styles.metricNote}>Across 8 categories</span>
          </article>
          <article className={styles.metric}>
            <span className={styles.metricLabel}>Low stock</span>
            <strong>12</strong>
            <span className={styles.metricNote}>Items need replenishing</span>
          </article>
          <article className={styles.metric}>
            <span className={styles.metricLabel}>Open orders</span>
            <strong>7</strong>
            <span className={styles.metricNote}>Awaiting fulfillment</span>
          </article>
        </div>

        <section
          className={styles.inventorySection}
          aria-labelledby="inventory-title"
        >
          <div className={styles.sectionHeading}>
            <div>
              <h2 id="inventory-title">Recent inventory</h2>
              <p>A quick look at your most recently updated items.</p>
            </div>
            <a href="/inventory" className={styles.viewAll}>
              View inventory <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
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
                    <td className={styles.itemName}>{item.name}</td>
                    <td>{item.sku}</td>
                    <td>{item.category}</td>
                    <td className={styles.quantity}>{item.quantity}</td>
                    <td>
                      <span
                        className={
                          item.status === "Low stock"
                            ? styles.lowStatus
                            : styles.goodStatus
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

        <footer className={styles.footer}>
          Inventory management, made straightforward.
        </footer>
      </section>
    </main>
  );
}
