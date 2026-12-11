import { useState } from "react";
import { toast } from "react-toastify";
import Header from "./components/header";
import Footer from "./components/footer";
import "./home.css";

const packages = [
  {
    id: "counter",
    name: "Biscuit",
    priceTzs: 120000,
    features: [
      "Admin panel",
      "One saler account",
      "Refund records",
      "Expenses records",
    ],
  },
  {
    id: "saler",
    name: "Chocolate",
    priceTzs: 200000,
    features: [
      "Admin panel",
      "One saler panel",
      "Loans records",
      "Refund records",
      "Expenses records",
    ],
  },
  {
    id: "shop",
    name: "Ice Cream",
    priceTzs: 320000,
    features: [
      "Admin panel",
      "Two salers panel",
      "Loans records",
      "Download and print reports",
      "Refund records",
      "Expenses records",
    ],
  },
  {
    id: "branch",
    name: "Cup Cake",
    priceTzs: 440000,
    features: [
      "Admin panel",
      "Two branches",
      "Two salers",
      "Loans records",
      "Download and print reports",
      "Refund records",
      "Expenses records",
    ],
  },
  {
    id: "sms",
    name: "Marshmallow",
    priceTzs: 650000,
    mostTaken: true,
    features: [
      "Admin panel",
      "Two branches",
      "Two salers",
      "Loans records",
      "Download and print reports",
      "Refund records",
      "Expenses records",
      "SMS services",
    ],
  },
  {
    id: "dealer",
    name: "Milkshake",
    priceTzs: 760000,
    features: [
      "Admin panel",
      "Three branches",
      "Three salers",
      "Loans records",
      "Download and print reports",
      "Refund records",
      "Expenses records",
      "SMS services",
    ],
  },
  {
    id: "unlimited",
    name: "Strawberry",
    priceTzs: 950000,
    features: [
      "Admin panel",
      "Unlimited branches",
      "Unlimited salers",
      "Loans records",
      "Download and print reports",
      "Refund records",
      "Expenses records",
      "SMS services",
    ],
  },
  {
    id: "garage",
    name: "Popcorn",
    priceTzs: 1200000,
    features: [
      "Admin panel",
      "Unlimited branches",
      "Unlimited salers",
      "One garage",
      "Loans records",
      "Download and print reports",
      "Refund records",
      "Expenses records",
      "SMS services",
    ],
  },
  {
    id: "garages",
    name: "Sweet Bread",
    priceTzs: 1500000,
    features: [
      "Admin panel",
      "Unlimited branches",
      "Unlimited salers",
      "Unlimited garages",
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
            <h1>Sale the part while the customer waits.</h1>
            <p className="lede">
              Open a sale, find the item, and take the payment from one screen.
              A retail saler charges the walk-in price to the customer at the counter.
              A wholesale saler charges the trade price and sales on to other shops.
              You see what sold today, and what is still in stock.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#packages">Pick a package</a>
            </div>
          </div>
        </section>

        <section className="product" id="product">
          <h2>Why salers use it</h2>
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
          <div className="privacy" id="privacy">
            <h3>Privacy</h3>
            <ul>
              <li>Sales stay with your shop. Another shop cannot open them.</li>
              <li>A saler sees their own counter. The owner sees the whole shop.</li>
              <li>A customer's payment sits on the receipt and is not passed on.</li>
            </ul>
          </div>
        </section>

        <section className="packages" id="packages">
          <h2>A package for the way you sale</h2>
          <p className="lede">From one saler account up to unlimited branches.</p>
          <div className="package-grid">
            {packages.map((item) => {
              const selected = item.id === chosenId;
              return (
                <article
                  key={item.id}
                  className={`package${item.mostTaken ? " most-taken" : ""}${selected ? " selected" : ""}`}
                >
                  {item.mostTaken && <p className="package-badge">Most choosen Package</p>}
                  <h3>{item.name}</h3>
                  {item.priceTzs != null && (
                    <p className="price">
                      <strong>{formatTZS(item.priceTzs)}</strong>
                      <span> per Year</span>
                    </p>
                  )}
                  <p className="package-free">
                    <span className="package-free-mark">1</span>
                    Month Free
                  </p>
                  <p className="package-services">Services this Package contain.</p>
                  <ul>
                    {item.features.map((feature) => (
                      <li key={feature}>
                        <i className="bi bi-check2-circle" aria-hidden="true"></i>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="btn btn-primary"
                    aria-pressed={selected}
                    onClick={() => {
                      setChosenId(item.id);
                      toast.info(`You should have an account to choose ${item.name}.`);
                    }}
                  >
                    {selected ? "Selected" : `Choose ${item.name}`}
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
