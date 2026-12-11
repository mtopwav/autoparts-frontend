import { useEffect } from "react";
import "./terms.css";

const sections = [
  {
    title: "Agreement",
    paragraphs: [
      "These terms cover Autospare POS. By creating an account or using the point of sale, you agree to them.",
      "Autospare POS is developed by FRECOM TECHNOLOGY.",
    ],
  },
  {
    title: "The service",
    paragraphs: [
      "Autospare POS is a point of sale for spare parts salers. You open a sale, find the item, and take the payment from one screen.",
      "A retail saler charges the walk-in price to the customer at the counter. A wholesale saler charges the trade price and sales on to other shops.",
    ],
  },
  {
    title: "Your account",
    paragraphs: [
      "You create an account with the shop name, the owner name, a Tanzania phone number, and a password. You sign in with that phone number and password.",
      "Keep the password to yourself. The owner sees the whole shop. A saler sees their own counter.",
    ],
  },
  {
    title: "Packages",
    paragraphs: [
      "You need an account before you choose a package. Each package is priced per year in Tanzanian shillings and includes 1 month free.",
      "The package card lists the services that package contains. That list sets the saler accounts, branches, reports, SMS, and garages your shop can use.",
    ],
  },
  {
    title: "Sales and records",
    paragraphs: [
      "Sales stay with your shop. Another shop cannot open them.",
      "Refunds, expenses, loans, and reports stay with the same shop. A customer's payment sits on the receipt and is not passed on.",
    ],
  },
  {
    title: "Payments you take",
    paragraphs: [
      "A sale can be recorded as cash, M-Pesa, Airtel Money, Mixx by Yas, or the bank. The payment stays on that sale in your shop.",
    ],
  },
  {
    title: "SMS",
    paragraphs: [
      "SMS services are included only on the packages that list them. Messages go out for that shop.",
    ],
  },
  {
    title: "The package term",
    paragraphs: [
      "A package runs for the year you choose, including the free month. When that time ends, you choose a package again to keep those services.",
    ],
  },
  {
    title: "Changes",
    paragraphs: [
      "FRECOM TECHNOLOGY can update these terms. The date above is the date of the latest terms. If you keep using Autospare POS after that date, you accept the update.",
    ],
  },
];

export default function Terms() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="terms-page">
      <main className="terms">
        <article className="terms-card">
          <h1>Terms and conditions</h1>
          <p className="terms-lede">These terms cover the use of Autospare POS for your shop.</p>
          <p className="terms-updated">Last updated 11 December 2026.</p>

          {sections.map((section, index) => (
            <section key={section.title} className="terms-section">
              <h2>
                <span>{index + 1}.</span>
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </article>
      </main>
    </div>
  );
}
