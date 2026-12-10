import { useState } from "react";
import Header from "./components/header";
import "./home.css";

const packages = [
  {
    id: "counter",
    name: "Counter",
    summary: "One seller account.",
    features: [
      "Admin panel",
      "One seller account",
      "Refund records",
      "Expenses records",
    ],
  },
  {
    id: "seller",
    name: "Seller",
    summary: "One seller panel, with loans.",
    features: [
      "Admin panel",
      "One seller panel",
      "Loans records",
      "Refund records",
      "Expenses records",
    ],
  },
  {
    id: "shop",
    name: "Shop",
    summary: "Two sellers, with reports.",
    features: [
      "Admin panel",
      "Two sellers panel",
      "Loans records",
      "Download and print reports",
      "Refund records",
      "Expenses records",
    ],
  },
  {
    id: "branch",
    name: "Branch",
    summary: "Two branches and two sellers.",
    features: [
      "Admin panel",
      "Two branches",
      "Two sellers",
      "Loans records",
      "Download and print reports",
      "Refund records",
      "Expenses records",
    ],
  },
  {
    id: "sms",
    name: "SMS",
    summary: "Two branches, with SMS.",
    features: [
      "Admin panel",
      "Two branches",
      "Two sellers",
      "Loans records",
      "Download and print reports",
      "Refund records",
      "Expenses records",
      "SMS services",
    ],
  },
  {
    id: "dealer",
    name: "Dealer",
    summary: "Three branches and three sellers.",
    features: [
      "Admin panel",
      "Three branches",
      "Three sellers",
      "Loans records",
      "Download and print reports",
      "Refund records",
      "Expenses records",
      "SMS services",
    ],
  },
  {
    id: "unlimited",
    name: "Unlimited",
    summary: "No limit on branches or sellers.",
    features: [
      "Admin panel",
      "Unlimited branches",
      "Unlimited sellers",
      "Loans records",
      "Download and print reports",
      "Refund records",
      "Expenses records",
      "SMS services",
    ],
  },
];

function formatTZS(amount) {
  const grouped = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `TZS ${grouped}`;
}

export default function Home() {
  const [chosenId, setChosenId] = useState("shop");
  const chosen = packages.find((item) => item.id === chosenId);

  return (
    <div className="home" id="top">
      <Header />

      <main>
        <section className="hero">
          <div className="hero-bg" aria-hidden="true">
            <span className="hero-photo parking" />
            <span className="hero-photo wheels" />
            <span className="hero-photo headlight" />
          </div>
          <div className="hero-copy">
            <h1>Sell the part while the customer waits.</h1>
            <p className="lede">
              Open a sale, find the item, and take the payment from one screen.
              A retail seller charges the walk-in price to the customer at the counter.
              A wholesale seller charges the trade price and sells on to other shops.
              You see what sold today, and what is still in stock.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#packages">Pick a package</a>
            </div>
          </div>
        </section>

        <section className="product" id="product">
          <h2>Why sellers use it</h2>
          <ul className="points">
            <li>
              <h3>The part is easy to find</h3>
              <p>Search by name, brand, or vehicle instead of walking the shelf.</p>
            </li>
            <li>
              <h3>You charge the right price</h3>
              <p>A walk-in customer and a dealer are not the same sale. Keep both prices.</p>
            </li>
            <li>
              <h3>You know the day's money</h3>
              <p>Cash, M-Pesa, Airtel Money, Mixx by Yas, or the bank, with the total in front of you.</p>
            </li>
          </ul>
          <div className="privacy">
            <h3>Privacy</h3>
            <ul>
              <li>Sales stay with your shop. Another shop cannot open them.</li>
              <li>A seller sees their own counter. The owner sees the whole shop.</li>
              <li>A customer's payment sits on the receipt and is not passed on.</li>
            </ul>
          </div>
        </section>

        <section className="packages" id="packages">
          <h2>A package for the way you sell</h2>
          <p className="lede">From one seller account up to unlimited branches.</p>
          <div className="package-grid">
            {packages.map((item) => {
              const selected = item.id === chosenId;
              return (
                <article key={item.id} className={`package${selected ? " selected" : ""}`}>
                  <h3>{item.name}</h3>
                  <p className="package-summary">{item.summary}</p>
                  {item.priceTzs != null && (
                    <p className="price">
                      <strong>{formatTZS(item.priceTzs)}</strong>
                      <span> / month</span>
                    </p>
                  )}
                  <ul>
                    {item.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="btn btn-primary"
                    aria-pressed={selected}
                    onClick={() => setChosenId(item.id)}
                  >
                    {selected ? "Selected" : `Choose ${item.name}`}
                  </button>
                </article>
              );
            })}
          </div>
          <p className="chosen" role="status">
            {chosen.priceTzs != null
              ? `${chosen.name}, ${formatTZS(chosen.priceTzs)} / month`
              : chosen.name}
          </p>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <strong>Autospare</strong>
          <p>Point of sale for spare parts sellers.</p>
        </div>
      </footer>
    </div>
  );
}
