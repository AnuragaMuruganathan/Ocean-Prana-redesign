"use client";

import { useState } from "react";

export default function ContactForm() {
  const [interest, setInterest] = useState("Freediving course");

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Ocean Prana enquiry: ${interest}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Interested in: ${interest}`,
      "",
      data.get("message"),
    ].join("\n");
    window.location.href = `mailto:contact@oceanprana.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field-pair">
        <label>
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <label>
        <span>I’m interested in</span>
        <select name="interest" value={interest} onChange={(event) => setInterest(event.target.value)}>
          <option>Freediving course</option>
          <option>Accommodation</option>
          <option>Yoga</option>
          <option>Restaurant</option>
          <option>Current offers</option>
        </select>
      </label>
      <label className="message-field">
        <span>Message</span>
        <textarea name="message" rows="3" required />
      </label>
      <button className="button button-accent" type="submit">Compose email</button>
      <p className="form-note">This opens your email app with your enquiry ready to send.</p>
    </form>
  );
}
