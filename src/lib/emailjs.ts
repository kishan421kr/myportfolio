import emailjs from "@emailjs/browser";
import { ContactFormData } from "@/types";

// Create a free account at https://www.emailjs.com and replace these
// with your own Service ID, Template ID, and Public Key.
const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "your_service_id";
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "your_template_id";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "your_public_key";

export async function sendContactEmail(data: ContactFormData) {
  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      from_name: data.name,
      from_email: data.email,
      subject: data.subject,
      message: data.message,
    },
    { publicKey: PUBLIC_KEY }
  );
}
