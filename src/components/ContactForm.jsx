import { useRef, useState } from "react";
import { site } from "../data/site.js";

const EMPTY = { name: "", email: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name";
  if (!EMAIL_RE.test(values.email.trim())) errors.email = "Please enter a valid email";
  if (!values.message.trim()) errors.message = "Please enter a message";
  return errors;
}

// No Formspree ID yet: open the visitor's email app with the message pre-filled.
function openMailto({ name, email, message }) {
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
}

function Field({ id, label, error, inputRef, multiline, ...inputProps }) {
  const Input = multiline ? "textarea" : "input";
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Input
        id={id}
        name={id}
        ref={inputRef}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
      />
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error | mailto | unavailable
  const refs = { name: useRef(null), email: useRef(null), message: useRef(null) };

  function handleChange(e) {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    // Clear an error as soon as the field becomes valid; new errors only appear on submit.
    if (errors[e.target.name] && !validate(next)[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      refs[firstInvalid].current.focus();
      return;
    }

    if (!site.formspreeId) {
      if (!site.email) return setStatus("unavailable");
      openMailto(values);
      return setStatus("mailto");
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          message: values.message,
          _replyto: values.email,
          _subject: `Portfolio message from ${values.name}`,
        }),
      });
      if (!res.ok) throw new Error(`Formspree responded ${res.status}`);
      setValues(EMPTY);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form card" onSubmit={handleSubmit} noValidate>
      <div className="field-row">
        <Field id="name" label="Name" autoComplete="name" value={values.name} onChange={handleChange} error={errors.name} inputRef={refs.name} />
        <Field
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
          inputRef={refs.email}
        />
      </div>
      <Field
        id="message"
        label="Message"
        multiline
        rows={6}
        value={values.message}
        onChange={handleChange}
        error={errors.message}
        inputRef={refs.message}
      />
      <div className="form-footer">
        <button type="submit" className="btn btn-solid" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send"}
        </button>

        <div aria-live="polite">
          {status === "success" && <p>Thanks! Your message is on its way. I'll get back to you soon.</p>}
          {status === "mailto" && <p>Your email app should open with the message ready to send.</p>}
        </div>
        <div role="alert">
          {status === "error" && (
            <p className="form-error">
              Sorry, something went wrong sending your message.
              {site.email && (
                <>
                  {" "}
                  Please email me at <a href={`mailto:${site.email}`}>{site.email}</a> instead.
                </>
              )}
            </p>
          )}
          {status === "unavailable" && (
            <p className="form-error">The contact form isn't set up yet. Please try again later.</p>
          )}
        </div>
      </div>
    </form>
  );
}
