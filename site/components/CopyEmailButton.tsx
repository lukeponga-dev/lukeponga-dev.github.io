"use client";

import { useState } from "react";

export default function CopyEmailButton() {
  const [message, setMessage] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("lukeponga9@gmail.com");
      setMessage("Email copied to clipboard.");
    } catch {
      setMessage("Clipboard unavailable. Email: lukeponga9@gmail.com");
    }
  }

  return (
    <span className="copy-email-wrap">
      <button className="button button-secondary" type="button" onClick={copyEmail}>
        Copy email
      </button>
      <span className="copy-email-status" role="status" aria-live="polite">{message}</span>
    </span>
  );
}
