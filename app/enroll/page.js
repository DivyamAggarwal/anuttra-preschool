"use client";

import { useState } from "react";

export default function EnrollPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(false);
    setError("");
    setLoading(true);

    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // --- Client-side validation ---

    // phone: must be exactly 10 digits (ignore spaces/dashes)
    const phoneDigitsOnly = (data.phone || "").replace(/\D/g, "");
    if (!/^[0-9]{10}$/.test(phoneDigitsOnly)) {
      setLoading(false);
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    data.phone = phoneDigitsOnly;

    // email: basic validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email || "")) {
      setLoading(false);
      setError("Please enter a valid email address.");
      return;
    }

    // --- Send to API route ---
    try {
      const res = await fetch("/api/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Failed to submit.");
      }

      setSubmitted(true);
      form.reset();
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {/* Top banner */}
      <section className="enroll-hero">
        <div className="container">
          <h1 style={{ fontSize: 32, marginBottom: 10 }}>
            Enroll at Anuttra Preschool
          </h1>
          <p style={{ maxWidth: 640, margin: "0 auto" }}>
            Tell us a few details about your child, and our admissions team
            will contact you to schedule a school tour and share next steps.
          </p>
        </div>
      </section>

      {/* White card with form */}
      <div className="enroll-form-wrap container">
        <h2 style={{ fontSize: 26, marginBottom: 18 }}>
          Application / Inquiry Form
        </h2>

        <form onSubmit={handleSubmit} noValidate>
          {/* Parent & child */}
          <div className="form-row">
            <div className="field">
              <label>Parent / Guardian Name</label>
              <input
                className="input"
                name="parentName"
                // placeholder="Jane Doe"
                required
              />
            </div>
            <div className="field">
              <label>Child's Name</label>
              <input
                className="input"
                name="childName"
                // placeholder="Max Doe"
                required
              />
            </div>
          </div>

          {/* Child info */}
          <div className="form-row">
            <div className="field">
              <label>Child's Date of Birth</label>
              <input className="input" type="date" name="dob" required />
            </div>
            <div className="field">
              <label>Program Interested In</label>
              <select className="input" name="program" defaultValue="" required>
                <option value="" disabled>
                  Select a program
                </option>
                <option value="Playschool">Playschool</option>
                <option value="Nursery">Nursery</option>
                <option value="Junior KG">Junior KG</option>
                <option value="Senior KG">Senior KG</option>
                <option value="Day Care">Day Care</option>
              </select>
            </div>
          </div>

          {/* Contact info */}
          <div className="form-row">
            <div className="field">
              <label>Email Address</label>
              <input
                className="input"
                type="email"
                name="email"
                placeholder="jane@example.com"
                required
              />
            </div>
            <div className="field">
              <label>Phone Number</label>
              <input
                className="input"
                type="tel"
                name="phone"
                placeholder="10-digit mobile number"
                maxLength={10}
                required
              />
            </div>
          </div>

          {/* Preferred start date */}
          <div className="form-row">
            <div className="field">
              <label>Preferred Start Date</label>
              <input className="input" type="date" name="startDate" />
            </div>
            <div className="field">
              <label>How did you hear about us?</label>
              <select className="input" name="source" defaultValue="">
                <option value="" disabled>
                  Please select
                </option>
                <option value="Friend / Parent Referral">
                  Friend / Parent Referral
                </option>
                <option value="Social Media">Social Media</option>
                <option value="Website / Google">Website / Google</option>
                <option value="Walk-in / Nearby">Walk-in / Nearby</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* Message */}
          <div style={{ marginTop: 14 }}>
            <label>Questions or Comments?</label>
            <textarea
              className="input"
              name="message"
              placeholder="Tell us anything we should know about your child or your expectations..."
            />
          </div>

          {/* Error message */}
          {error && (
            <div
              style={{
                marginTop: 12,
                padding: "8px 12px",
                borderRadius: 8,
                background: "#fee2e2",
                color: "#b91c1c",
                fontSize: 13,
              }}
            >
              {error}
            </div>
          )}

          {/* Submit button */}
          <div style={{ marginTop: 18 }}>
            <button
              type="submit"
              className="btn-apply"
              style={{
                background: "var(--secondary)",
                opacity: loading ? 0.7 : 1,
              }}
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Inquiry"}
            </button>
          </div>

          {/* Success message */}
          {submitted && !error && (
            <div
              style={{
                marginTop: 16,
                padding: "10px 14px",
                borderRadius: 10,
                background: "#e0f7e9",
                color: "#166534",
                fontSize: 14,
              }}
            >
              ✅ Thank you! Your inquiry has been received. Our team will contact
              you shortly to schedule a tour and share enrollment details.
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
