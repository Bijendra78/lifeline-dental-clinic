const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const form = document.querySelector(".appointment-form");
const status = document.querySelector("#form-status");
const clinicWhatsAppNumber = "918178438769";

if (form && status) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const submitButton = form.querySelector('button[type="submit"]');
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const treatment = String(data.get("treatment") || "").trim();
    const preferredTime = String(data.get("preferred_time") || "").trim();
    const phoneDigits = phone.replace(/\D/g, "");

    if (!name || !phone || !treatment || !preferredTime) {
      status.textContent = "Please fill all required fields before submitting.";
      return;
    }

    if (phoneDigits.length < 10) {
      status.textContent = "Please enter a valid phone number.";
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Opening WhatsApp...";
    }
    status.textContent = "Opening WhatsApp...";

    const message = encodeURIComponent(
      `Hello Lifeline Dental Clinic,\n\nI would like to book an appointment.\n\nName: ${name}\nPhone: ${phone}\nTreatment: ${treatment}\nPreferred Time: ${preferredTime}\n\nPlease contact me.`
    );

    window.open(`https://wa.me/${clinicWhatsAppNumber}?text=${message}`, "_blank", "noopener");
    status.textContent = "WhatsApp opened. Please send the message to complete your appointment inquiry.";
    form.reset();
    window.setTimeout(() => {
      window.location.href = "thank-you.html";
    }, 900);
  });
}
