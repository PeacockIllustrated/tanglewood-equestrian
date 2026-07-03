"use server";

/*
  Enquiry handling for the "Arrange a visit" form. Phase 2, per docs/PROJECT.md:
  a server action that emails Nicolle through Resend, with spam protection and
  no database. Resend is called over fetch so no extra dependency is needed.

  The form asks the questions a yard would ask, so the email carries the
  enquiry type and its follow-up answers (horses and timing for livery, the
  focus for coaching) alongside the message. Select answers are checked
  against whitelists; anything unexpected is simply dropped rather than
  rejected, so a stale or tampered form still delivers the enquiry.

  Runtime configuration (set in Vercel project settings, or .env.local):
    RESEND_API_KEY      the Resend API key
    ENQUIRY_TO_EMAIL    where enquiries are delivered (the yard inbox)
    ENQUIRY_FROM_EMAIL  a verified Resend sender; defaults to the Resend
                        onboarding sender for testing
  Until the first two are set, the form validates and responds cleanly but asks
  the visitor to call instead.
*/

export type EnquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_TEL = "07815 953 873";

const ENQUIRY_LABELS: Record<string, string> = {
  livery: "Livery",
  coaching: "Coaching",
  hub: "Communal hub hire",
  visit: "A look around the yard",
};

const HORSES_OPTIONS = ["One horse", "Two horses", "Three or more"];
const TIMEFRAME_OPTIONS = [
  "As soon as possible",
  "In the coming months",
  "Just exploring for now",
];
const FOCUS_OPTIONS = [
  "Flatwork and schooling",
  "Competition preparation",
  "Confidence and mindset",
  "Not sure yet",
];
const CONTACT_OPTIONS = ["email", "phone"];

const pick = (value: FormDataEntryValue | null, allowed: string[]) => {
  const v = String(value ?? "").trim();
  return allowed.includes(v) ? v : "";
};

export async function sendEnquiry(
  _prev: EnquiryState,
  formData: FormData
): Promise<EnquiryState> {
  // Honeypot. The field is hidden from people; bots tend to fill it. If it has
  // a value, quietly accept the submission and drop it.
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { status: "success" };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const enquiryKey = pick(formData.get("enquiry"), Object.keys(ENQUIRY_LABELS));
  const enquiryLabel = ENQUIRY_LABELS[enquiryKey] ?? "General";
  const horses = pick(formData.get("horses"), HORSES_OPTIONS);
  const timeframe = pick(formData.get("timeframe"), TIMEFRAME_OPTIONS);
  const focus = pick(formData.get("focus"), FOCUS_OPTIONS);
  const contact = pick(formData.get("contact"), CONTACT_OPTIONS);

  if (!name || !email || !message) {
    return {
      status: "error",
      message: "Please add your name, email and a short message.",
    };
  }
  if (!EMAIL_PATTERN.test(email)) {
    return {
      status: "error",
      message: "Please check your email address and try again.",
    };
  }
  if (contact === "phone" && !phone) {
    return {
      status: "error",
      message:
        "Please add a phone number so we can call you back, or choose email instead.",
    };
  }
  if (message.length > 2000) {
    return { status: "error", message: "Please shorten your message a little." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from =
    process.env.ENQUIRY_FROM_EMAIL ??
    "Tanglewood Equestrian <onboarding@resend.dev>";

  if (!apiKey || !to) {
    return {
      status: "error",
      message: `The enquiry form is not connected yet. Please call us on ${PHONE_TEL}.`,
    };
  }

  const lines = [
    "New enquiry from the Tanglewood Equestrian website.",
    "",
    `Enquiry: ${enquiryLabel}`,
    ...(horses ? [`Horses: ${horses}`] : []),
    ...(timeframe ? [`Hoping to move: ${timeframe}`] : []),
    ...(focus ? [`Coaching focus: ${focus}`] : []),
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Prefers to hear back: ${contact === "phone" ? "By phone" : "By email"}`,
    "",
    "Message:",
    message,
  ];

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `${enquiryLabel} enquiry from ${name}`,
        text: lines.join("\n"),
      }),
    });

    if (!response.ok) {
      return {
        status: "error",
        message: `Something went wrong sending your enquiry. Please call us on ${PHONE_TEL}.`,
      };
    }

    return { status: "success" };
  } catch {
    return {
      status: "error",
      message: `Something went wrong sending your enquiry. Please call us on ${PHONE_TEL}.`,
    };
  }
}
