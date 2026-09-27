import { useState } from "react";
import { useTheme } from "../hooks/useTheme.js";
import { site } from "../data/site.js";
import Scene from "./Scene.jsx";
import ContactForm from "./ContactForm.jsx";
import RomanOnly from "./RomanOnly.jsx";
import ViaAppia from "./ViaAppia.jsx";
import Todo from "./Todo.jsx";
import { CheckIcon, CopyIcon } from "./Icons.jsx";

function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is still visible to copy by hand.
    }
  }

  return (
    <>
      <button type="button" className="icon-btn" onClick={copy} aria-label="Copy email address">
        {copied ? <CheckIcon /> : <CopyIcon />}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </>
  );
}

export default function Contact({ direction }) {
  const { roman } = useTheme();

  return (
    <Scene id="contact" className="section" direction={direction} aria-labelledby="contact-title">
      <div className="container contact">
        <p className="section-label">{roman ? "V. — SCRIBE MIHI" : "05. Contact"}</p>
        <h2 id="contact-title">Let's work together</h2>
        <p className="lede">
          I'm open to internships, junior roles and collaborations. Send me a message and I'll get back to you.
        </p>

        <ContactForm />

        <p className="direct-email">
          Or email me directly at{" "}
          {site.email ? (
            <>
              <a href={`mailto:${site.email}`}>
                <strong>{site.email}</strong>
              </a>
              <CopyEmail email={site.email} />
            </>
          ) : (
            <Todo>contact email</Todo>
          )}
        </p>

        <RomanOnly as="figure" className="via-appia-figure">
          <ViaAppia />
          <figcaption className="roman-caption">
            Via Appia, 312 BC — all roads lead to Rome, and this one leads to my inbox
          </figcaption>
        </RomanOnly>
      </div>
    </Scene>
  );
}
