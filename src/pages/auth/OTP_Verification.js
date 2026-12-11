import { useRef, useState } from "react";
import { toast } from "react-toastify";
import Header from "../components/header";
import "./OTP_Verification.css";

const LENGTH = 6;

function onlyDigits(value) {
  return value.replace(/\D/g, "");
}

export default function OTPVerification() {
  const [digits, setDigits] = useState(() => Array(LENGTH).fill(""));
  const [error, setError] = useState("");
  const inputs = useRef([]);

  const focusAt = (index) => {
    const box = inputs.current[Math.max(0, Math.min(index, LENGTH - 1))];
    box?.focus();
    box?.select();
  };

  const writeDigits = (start, value) => {
    const clean = onlyDigits(value).slice(0, LENGTH - start);
    if (!clean) {
      setDigits((current) => {
        const next = [...current];
        next[start] = "";
        return next;
      });
      return;
    }
    setDigits((current) => {
      const next = [...current];
      clean.split("").forEach((char, offset) => {
        next[start + offset] = char;
      });
      return next;
    });
    focusAt(start + clean.length);
  };

  const onKeyDown = (index, event) => {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      event.preventDefault();
      setDigits((current) => {
        const next = [...current];
        next[index - 1] = "";
        return next;
      });
      focusAt(index - 1);
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusAt(index - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      focusAt(index + 1);
    }
  };

  const submit = (event) => {
    event.preventDefault();
    if (digits.some((digit) => !digit)) {
      setError("Enter the 6-digit code.");
      return;
    }
    toast.success("Code verified.");
    window.location.hash = "#signin";
  };

  const sendAgain = (event) => {
    event.preventDefault();
    setDigits(Array(LENGTH).fill(""));
    setError("");
    toast.info("A new code was sent to your phone.");
    focusAt(0);
  };

  return (
    <div className="otp-page">
      <Header />
      <main className="otp">
        <form className="otp-card" onSubmit={submit} noValidate>
          <h1>Enter the code</h1>
          <p className="otp-lede">Enter the 6-digit code sent to your phone.</p>

          <div className="otp-boxes" role="group" aria-label="Verification code">
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(node) => {
                  inputs.current[index] = node;
                }}
                className="otp-box"
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                maxLength={index === 0 ? LENGTH : 1}
                aria-label={`Digit ${index + 1}`}
                aria-invalid={Boolean(error)}
                value={digit}
                onChange={(event) => {
                  setError("");
                  writeDigits(index, event.target.value);
                }}
                onKeyDown={(event) => onKeyDown(index, event)}
                onPaste={(event) => {
                  event.preventDefault();
                  setError("");
                  writeDigits(0, event.clipboardData.getData("text"));
                }}
                onFocus={(event) => event.target.select()}
              />
            ))}
          </div>
          {error && <p className="otp-error">{error}</p>}

          <button className="btn btn-primary otp-submit" type="submit">
            Verify
          </button>
          <p className="otp-again">
            Didn't get the code? <a href="#otp" onClick={sendAgain}>Send again</a>
          </p>
          <p className="otp-switch">
            <a href="#signin">Back to sign in</a>
          </p>
        </form>
      </main>
    </div>
  );
}
