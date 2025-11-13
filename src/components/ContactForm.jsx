// src/components/ContactForm.jsx
import React from "react";
import { useForm, ValidationError } from "@formspree/react";

export default function ContactForm() {
  // Replace YOUR_FORM_ID_HERE with your Formspree form ID
  const [state, handleSubmit] = useForm("mdkykppw");

  return (
    <section
      id="connect"
      style={{
        padding: "60px 20px",
        background: "var(--bg)",
        color: "var(--text)",
        transition: "background 0.3s ease, color 0.3s ease"
      }}
    >
      <div className="container" style={{ maxWidth: 700 }}>
        
        {/* Heading */}
        <h2
          style={{
            textAlign: "center",
            fontSize: "2rem",
            fontWeight: 800,
            marginBottom: 10,
            background:
              "linear-gradient(90deg, var(--accent-start), var(--accent-end))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}
        >
          Connect With Me
        </h2>

        <p style={{ textAlign: "center", color: "var(--muted)", marginBottom: 30 }}>
          Have questions, opportunities, or mentorship suggestions?  
          Send me a message — I’d love to connect.
        </p>

        {/* Success Message */}
        {state.succeeded ? (
          <p
            style={{
              color: "var(--accent-end)",
              textAlign: "center",
              fontWeight: 700,
              fontSize: 18
            }}
          >
            Thanks! Your message has been sent successfully.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              background: "var(--card)",
              padding: 24,
              borderRadius: "var(--radius-md)",
              boxShadow: "var(--shadow-sm)"
            }}
          >
            {/* Name */}
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label htmlFor="name" style={{ fontWeight: 600 }}>
                Your Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Enter your name"
                style={{
                  padding: "10px 12px",
                  borderRadius: 8,
                  border: "1px solid rgba(0,0,0,0.1)",
                  background: "var(--bg)",
                  color: "var(--text)"
                }}
              />
            </div>

            {/* Email */}
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label htmlFor="email" style={{ fontWeight: 600 }}>
                Your Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                placeholder="Enter your email"
                style={{
                  padding: "10px 12px",
                  borderRadius: 8,
                  border: "1px solid rgba(0,0,0,0.1)",
                  background: "var(--bg)",
                  color: "var(--text)"
                }}
              />
              <ValidationError
                prefix="Email"
                field="email"
                errors={state.errors}
              />
            </div>

            {/* Message */}
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label htmlFor="message" style={{ fontWeight: 600 }}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                placeholder="Write your message here..."
                rows="5"
                style={{
                  padding: "10px 12px",
                  borderRadius: 8,
                  border: "1px solid rgba(0,0,0,0.1)",
                  background: "var(--bg)",
                  color: "var(--text)",
                  resize: "vertical"
                }}
              />
              <ValidationError
                prefix="Message"
                field="message"
                errors={state.errors}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={state.submitting}
              style={{
                padding: "12px 16px",
                fontWeight: 700,
                borderRadius: 10,
                border: "none",
                cursor: "pointer",
                color: "#fff",
                background:
                  "linear-gradient(90deg, var(--accent-start), var(--accent-end))",
                opacity: state.submitting ? 0.6 : 1,
                transition: "opacity 0.3s ease"
              }}
            >
              {state.submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
