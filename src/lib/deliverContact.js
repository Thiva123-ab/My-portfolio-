import { SITE } from "../data/site.js";

export function getWeb3FormsKey() {
  return (
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
    SITE.web3formsAccessKey ||
    ""
  ).trim();
}

export function buildMailtoHref({ name, email, subject, message }) {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(
    subject || `Inquiry from ${name || "Portfolio Visitor"}`
  )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
}

export function buildWhatsAppHref({ name, email, subject, message }) {
  const text = `Hi Thivanka, I'm ${name} (${email}).${
    subject ? `\n\nSubject: ${subject}` : ""
  }\n\n${message}`;
  return `https://wa.me/94717359120?text=${encodeURIComponent(text)}`;
}

export async function sendViaWeb3Forms({ name, email, subject, message, hp }) {
  const accessKey = getWeb3FormsKey();
  if (!accessKey) return { ok: false, skipped: true };

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      name,
      email,
      subject: subject || `Portfolio message from ${name}`,
      message,
      from_name: "thivankatharuka.tech",
      botcheck: Boolean(hp),
    }),
  });
  const data = await res.json().catch(() => ({}));
  return {
    ok: Boolean(res.ok && data.success === true),
    error: data.message || null,
  };
}

export async function sendViaContactApi(payload) {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const result = await response.json().catch(() => ({}));
  return {
    ok: Boolean(response.ok && result.success && result.delivered !== false),
    status: response.status,
    error: result.error || null,
  };
}

/**
 * Browser-side FormSubmit AJAX delivery (zero-config, no API key required).
 * Must run in the browser so Origin/Referer headers are sent properly.
 */
export async function sendViaFormSubmit({ name, email, subject, message, hp }) {
  const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(SITE.email)}`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name,
      email,
      _replyto: email,
      _subject: `[Portfolio] ${subject || `Message from ${name}`}`,
      message,
      _template: "table",
      _captcha: "false",
      _honey: hp || "",
    }),
  });
  const data = await res.json().catch(() => ({}));
  const isSuccess = res.ok && (data.success === true || data.success === "true");
  const needsActivation =
    typeof data.message === "string" &&
    data.message.toLowerCase().includes("activation");

  return {
    ok: isSuccess,
    needsActivation,
    error: data.message || null,
  };
}
