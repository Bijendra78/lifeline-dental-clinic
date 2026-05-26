"use client";

import { FormEvent, useState } from "react";
import { createWhatsAppUrl } from "@/lib/clinic";

type SubmitState = "idle" | "loading" | "success" | "error";

export default function AppointmentForm() {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const treatment = String(formData.get("treatment") || "").trim();
    const preferredTime = String(formData.get("preferred_time") || "").trim();
    const phoneDigits = phone.replace(/\D/g, "");

    if (!name || !phone || !treatment || !preferredTime) {
      setSubmitState("error");
      setMessage("Please fill all required fields before submitting.");
      return;
    }

    if (phoneDigits.length < 10) {
      setSubmitState("error");
      setMessage("Please enter a valid phone number.");
      return;
    }

    setSubmitState("loading");
    setMessage("Opening WhatsApp...");

    const whatsappMessage = `Hello Lifeline Dental Clinic,

I would like to book an appointment.

Name: ${name}
Phone: ${phone}
Treatment: ${treatment}
Preferred Time: ${preferredTime}

Please contact me.`;

    window.open(createWhatsAppUrl(whatsappMessage), "_blank", "noopener,noreferrer");
    setSubmitState("success");
    setMessage("WhatsApp opened. Please send the message to complete your appointment inquiry.");
    form.reset();

    window.setTimeout(() => {
      window.location.href = "/thank-you";
    }, 900);
  }

  const isLoading = submitState === "loading";

  return (
    <form className="appointment-form" name="appointment" aria-describedby="form-status" onSubmit={handleSubmit}>
      <label>
        Full name *
        <input type="text" name="name" placeholder="Your name" autoComplete="name" required />
      </label>
      <label>
        Phone number *
        <input type="tel" name="phone" placeholder="10-digit mobile" autoComplete="tel" inputMode="tel" required />
      </label>
      <label>
        Treatment needed
        <select name="treatment" required>
          <option value="">Select a service</option>
          <option>Root canal or tooth pain</option>
          <option>Teeth whitening</option>
          <option>Kids dental check-up</option>
          <option>Dentures or implants</option>
          <option>Braces or aligners</option>
          <option>Cleaning and check-up</option>
        </select>
      </label>
      <label>
        Preferred time *
        <input type="text" name="preferred_time" placeholder="Morning, afternoon, evening, or date/time" required />
      </label>
      <button className="button button-primary" type="submit" disabled={isLoading}>
        {isLoading ? "Opening WhatsApp..." : "Submit Appointment Request"}
      </button>
      <p className={`form-status ${submitState === "error" ? "form-status-error" : ""}`} id="form-status" role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
