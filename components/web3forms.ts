const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "5165182b-8fb1-406c-ac02-9b06efb9ee9d";

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  message: string;
  subject?: string;
}

export interface ContactSubmissionResult {
  ok: boolean;
  message: string;
}

export async function submitWeb3Form(
  payload: ContactSubmissionPayload,
): Promise<ContactSubmissionResult> {
  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        name: payload.name.trim(),
        email: payload.email.trim(),
        message: payload.message.trim(),
        ...(payload.subject?.trim() ? { subject: payload.subject.trim() } : {}),
      }),
    });

    const data = (await response.json().catch(() => null)) as
      | { success?: boolean; message?: string }
      | null;

    if (response.ok && data?.success) {
      return {
        ok: true,
        message:
          data.message ||
          "Message sent. Thanks for reaching out — I will get back to you soon.",
      };
    }

    return {
      ok: false,
      message:
        data?.message ||
        "Could not send your message right now. Please try again or email me directly.",
    };
  } catch {
    return {
      ok: false,
      message:
        "Network error while sending your message. Please check your connection or email me directly.",
    };
  }
}
