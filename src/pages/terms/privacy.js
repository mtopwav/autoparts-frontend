import { useEffect } from "react";
import "./privacy.css";

const sections = [
  {
    title: "This note",
    paragraphs: [
      "This note covers Autospare POS. It says what your shop keeps, and who can see it.",
      "Autospare POS is developed by FRECOM TECHNOLOGY.",
    ],
  },
  {
    title: "The account",
    paragraphs: [
      "The account holds the shop name, the owner name, a Tanzania phone number, and a password. You sign in with that phone number and password.",
      "The password is for your shop. Keep it to yourself.",
    ],
  },
  {
    title: "Shop records",
    paragraphs: [
      "The shop records sales, the items in stock, the walk-in price, and the trade price. It also records refunds, expenses, loans, and reports.",
    ],
  },
  {
    title: "Payments",
    paragraphs: [
      "A sale can be recorded as cash, M-Pesa, Airtel Money, Mixx by Yas, or the bank. A customer's payment sits on the receipt and is not passed on.",
    ],
  },
  {
    title: "Who can see the shop",
    paragraphs: [
      "Sales stay with your shop. Another shop cannot open them.",
      "The owner sees the whole shop. A saler sees their own counter.",
    ],
  },
  {
    title: "SMS",
    paragraphs: [
      "SMS services are included only on the packages that list them. A message goes out for that shop, and the phone number on it stays with the shop.",
    ],
  },
  {
    title: "Changes",
    paragraphs: [
      "FRECOM TECHNOLOGY can update this note. The date above is the date of the latest note. If you keep using Autospare POS after that date, you accept the update.",
    ],
  },
];

export default function Privacy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="privacy-page">
      <main className="privacy-doc">
        <article className="privacy-card">
          <h1>Privacy</h1>
          <p className="privacy-lede">This note covers what Autospare POS keeps for your shop.</p>
          <p className="privacy-updated">Last updated 11 December 2026.</p>

          {sections.map((section, index) => (
            <section key={section.title} className="privacy-section">
              <h2>
                <span>{index + 1}.</span>
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}

          <p className="privacy-switch">
            Read the <a href="#terms">terms and conditions</a>.
          </p>
        </article>
      </main>
    </div>
  );
}
