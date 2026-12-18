import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Header from "../components/header";
import "./signin.css";

const empty = {
  country: "",
  phone: "",
  password: "",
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

export default function Signin() {
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [codeOpen, setCodeOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: name === "phone" ? protectCountryCode(current.phone, value, current.country) : value,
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

    if (!form.country) next.country = "Select the country code.";
    if (localNumber(form.phone, form.country).length < 9) next.phone = "Enter a phone number.";
    if (!form.password) next.password = "Enter your password.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    localStorage.setItem(
      "user",
      JSON.stringify({
        userType: "admin",
        username: withCountryCode(form.phone, form.country),
      })
    );
    toast.success("Signed in.");
    navigate("/admin/dashboard");
  };

  return (
    <div className="signin-page">
      <Header />
      <main className="signin">
        <form className="signin-card" onSubmit={submit} noValidate>
          <h1>Sign in</h1>
          <p className="signin-lede">Sign in to choose a package for your shop.</p>

          <div className="signin-field">
            <label htmlFor="phone">Phone</label>
            <div className="signin-phone">
              <span className="signin-code-label" id="country-label">Country code</span>
              <div className="signin-code">
                <button
                  id="country"
                  type="button"
                  className="signin-code-btn"
                  role="combobox"
                  aria-haspopup="listbox"
                  aria-expanded={codeOpen}
                  aria-controls="country-list"
                  aria-labelledby="country-label"
                  aria-required="true"
                  aria-invalid={Boolean(errors.country)}
                  onClick={() => setCodeOpen((open) => !open)}
                >
                  {form.country ? <TanzaniaFlag /> : null}
                </button>
                {codeOpen && (
                  <ul id="country-list" className="signin-code-list" role="listbox" aria-labelledby="country-label">
                    <li>
                      <button
                        type="button"
                        className="signin-code-option"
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
            {errors.country && <p className="signin-error">{errors.country}</p>}
            {errors.phone && <p className="signin-error">{errors.phone}</p>}
          </div>

          <div className="signin-field">
            <label htmlFor="password">Password</label>
            <div className="signin-secret">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={form.password}
                onChange={update}
                aria-invalid={Boolean(errors.password)}
              />
              <button
                type="button"
                className="signin-secret-btn"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((open) => !open)}
              >
                <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`} aria-hidden="true"></i>
              </button>
            </div>
            {errors.password && <p className="signin-error">{errors.password}</p>}
          </div>

          <button className="btn btn-primary signin-submit" type="submit">
            Sign in
          </button>
          <p className="signin-forgot">
            <a href="#forgot">Forgot password</a>
          </p>
          <p className="signin-switch">
            Need an account? <a href="#signup">Create account</a>
          </p>
        </form>
      </main>
    </div>
  );
}
