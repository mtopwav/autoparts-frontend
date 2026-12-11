import { useState } from "react";
import Header from "../components/header";
import "./signup.css";

const empty = {
  shop: "",
  name: "",
  country: "",
  phone: "",
  password: "",
  confirm: "",
  agree: false,
};

function onlyDigits(value) {
  return value.replace(/\D/g, "");
}

function enteredDigits(phone, code) {
  const source = code && phone.startsWith(code) ? phone.slice(code.length) : phone;
  return onlyDigits(source);
}

function localNumber(phone, code) {
  return enteredDigits(phone, code).replace(/^0+/, "").slice(0, 9);
}

function withCountryCode(phone, code) {
  return code + localNumber(phone, code);
}

function protectCountryCode(previous, next, code) {
  if (!code) return enteredDigits(next, "").slice(0, 9);
  const source = next.startsWith(code) ? next : previous;
  return code + localNumber(source, code);
}

function passwordRules(password) {
  return [
    { id: "length", label: "8 or more characters", met: password.length >= 8 },
    { id: "capital", label: "A capital letter", met: /[A-Z]/.test(password) },
    { id: "small", label: "A small letter", met: /[a-z]/.test(password) },
    { id: "number", label: "A number", met: /\d/.test(password) },
    { id: "symbol", label: "A symbol", met: /[^A-Za-z0-9]/.test(password) },
  ];
}

function strongPassword(password) {
  return passwordRules(password).every((rule) => rule.met);
}

function TanzaniaFlag() {
  return (
    <svg className="tz-flag" viewBox="0 0 24 16" aria-hidden="true">
      <rect width="24" height="16" fill="#1eb53a" />
      <polygon points="0,16 24,16 24,0" fill="#00a3dd" />
      <line x1="0" y1="16" x2="24" y2="0" stroke="#fcd116" strokeWidth="5" />
      <line x1="0" y1="16" x2="24" y2="0" stroke="#000" strokeWidth="2.6" />
    </svg>
  );
}

export default function Signup() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [codeOpen, setCodeOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const update = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: name === "phone"
        ? protectCountryCode(current.phone, value, current.country)
        : type === "checkbox"
          ? checked
          : value,
    }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const guardPhone = (event) => {
    const digit = /^[0-9]$/.test(event.key);
    const shortcut = event.ctrlKey || event.metaKey;
    const allowed = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab", "Home", "End"];
    if (!digit && !shortcut && !allowed.includes(event.key)) {
      event.preventDefault();
      return;
    }
    if (digit) {
      const start = event.target.selectionStart ?? 0;
      const end = event.target.selectionEnd ?? 0;
      const selectedDigits = onlyDigits(event.target.value.slice(start, end)).length;
      const currentDigits = form.country
        ? localNumber(form.phone, form.country).length
        : enteredDigits(form.phone, "").length;
      if (currentDigits - selectedDigits >= 9) {
        event.preventDefault();
        return;
      }
    }
    if (!form.country) return;
    const start = event.target.selectionStart ?? 0;
    if (event.key === "0" && start === form.country.length) {
      event.preventDefault();
      return;
    }
    if (event.key !== "Backspace" && event.key !== "Delete") return;
    const end = event.target.selectionEnd ?? 0;
    if (start >= form.country.length && end >= form.country.length) return;
    event.preventDefault();
    const keepFrom = Math.max(end, form.country.length);
    const next = form.country + onlyDigits(event.target.value.slice(keepFrom));
    setForm((current) => ({ ...current, phone: next }));
    const caret = form.country.length;
    requestAnimationFrame(() => {
      event.target.setSelectionRange(caret, caret);
    });
  };

  const submit = (event) => {
    event.preventDefault();
    const next = {};

    if (!form.shop.trim()) next.shop = "Enter the shop name.";
    if (!form.name.trim()) next.name = "Enter the saler name.";
    if (!form.country) next.country = "Select the country code.";
    if (localNumber(form.phone, form.country).length < 9) next.phone = "Enter a phone number.";
    if (!strongPassword(form.password)) {
      const missing = passwordRules(form.password)
        .filter((rule) => !rule.met)
        .map((rule) => rule.label.toLowerCase());
      next.password = `Still missing ${missing.join(", ")}.`;
    }
    if (form.password !== form.confirm) next.confirm = "Passwords do not match.";
    if (!form.agree) next.agree = "Agree to the terms and privacy.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    window.location.hash = "#otp";
  };

  return (
    <div className="signup-page">
      <Header />
      <main className="signup">
        <form className="signup-card" onSubmit={submit} noValidate>
          <h1>Create account</h1>
          <p className="signup-lede">An account lets you choose a package for your shop.</p>

          <div className="signup-field">
            <label htmlFor="shop">Shop Name</label>
            <input
              id="shop"
              name="shop"
              type="text"
              autoComplete="organization"
              placeholder="Brielle Autospare Parts L.T.D"
              value={form.shop}
              onChange={update}
              aria-invalid={Boolean(errors.shop)}
            />
            {errors.shop && <p className="signup-error">{errors.shop}</p>}
          </div>

          <div className="signup-field">
            <label htmlFor="name">Owner Name</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Brielle Victor Mtopwa"
              value={form.name}
              onChange={update}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <p className="signup-error">{errors.name}</p>}
          </div>

          <div className="signup-field">
            <label htmlFor="phone">Phone</label>
            <div className="signup-phone">
              <span className="signup-code-label" id="country-label">Country code</span>
              <div className="signup-code">
                <button
                  id="country"
                  type="button"
                  className="signup-code-btn"
                  aria-haspopup="listbox"
                  aria-expanded={codeOpen}
                  aria-labelledby="country-label"
                  aria-required="true"
                  aria-invalid={Boolean(errors.country)}
                  onClick={() => setCodeOpen((open) => !open)}
                >
                  {form.country ? <TanzaniaFlag /> : null}
                </button>
                {codeOpen && (
                  <ul className="signup-code-list" role="listbox" aria-labelledby="country-label">
                    <li>
                      <button
                        type="button"
                        className="signup-code-option"
                        role="option"
                        aria-selected={form.country === "+255"}
                        onClick={() => {
                          setForm((current) => ({
                            ...current,
                            country: "+255",
                            phone: withCountryCode(current.phone, "+255"),
                          }));
                          setErrors((current) => ({ ...current, country: "" }));
                          setCodeOpen(false);
                        }}
                      >
                        <TanzaniaFlag />
                      </button>
                    </li>
                  </ul>
                )}
              </div>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel-national"
                inputMode="tel"
                placeholder="712345689"
                value={form.phone}
                onChange={update}
                onKeyDown={guardPhone}
                aria-invalid={Boolean(errors.phone)}
              />
            </div>
            {errors.country && <p className="signup-error">{errors.country}</p>}
            {errors.phone && <p className="signup-error">{errors.phone}</p>}
          </div>

          <div className="signup-field">
            <label htmlFor="password">Password</label>
            <div className="signup-secret">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={form.password}
                onChange={update}
                aria-invalid={Boolean(errors.password)}
                aria-describedby="password-rules"
              />
              <button
                type="button"
                className="signup-secret-btn"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((open) => !open)}
              >
                <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`} aria-hidden="true"></i>
              </button>
            </div>
            <div className="signup-rules" id="password-rules" aria-live="polite">
              {passwordRules(form.password).map((rule) => {
                const started = form.password.length > 0 || Boolean(errors.password);
                const state = rule.met ? "is-met" : started ? "is-missing" : "";
                return (
                  <p key={rule.id} className={state}>
                    <i className={`bi ${rule.met ? "bi-check2-circle" : "bi-circle"}`} aria-hidden="true"></i>
                    {rule.label}
                  </p>
                );
              })}
            </div>
          </div>

          <div className="signup-field">
            <label htmlFor="confirm">Confirm Password</label>
            <div className="signup-secret">
              <input
                id="confirm"
                name="confirm"
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                value={form.confirm}
                onChange={update}
                onPaste={(event) => event.preventDefault()}
                aria-invalid={Boolean(errors.confirm)}
              />
              <button
                type="button"
                className="signup-secret-btn"
                aria-label={showConfirm ? "Hide password" : "Show password"}
                aria-pressed={showConfirm}
                onClick={() => setShowConfirm((open) => !open)}
              >
                <i className={`bi ${showConfirm ? "bi-eye-slash" : "bi-eye"}`} aria-hidden="true"></i>
              </button>
            </div>
            {errors.confirm && <p className="signup-error">{errors.confirm}</p>}
          </div>

          <div className="signup-field">
            <label className="signup-agree" htmlFor="agree">
              <input
                id="agree"
                name="agree"
                type="checkbox"
                checked={form.agree}
                onChange={update}
                aria-invalid={Boolean(errors.agree)}
              />
              <span className="signup-agree-box" aria-hidden="true">
                <i className="bi bi-check2"></i>
              </span>
              <span className="signup-agree-text">
                I agree to the <a href="#terms">terms and conditions</a> and <a href="#privacy">privacy</a>.
              </span>
            </label>
            {errors.agree && <p className="signup-error">{errors.agree}</p>}
          </div>

          <button className="btn btn-primary signup-submit" type="submit">
            Create account
          </button>
          <p className="signup-switch">
            Already have an account? <a href="#signin">Sign in</a>
          </p>
        </form>
      </main>
    </div>
  );
}
