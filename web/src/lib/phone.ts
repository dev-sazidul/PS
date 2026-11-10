/** WhatsApp chat link for a displayed phone number. Digits only, so +880… still works. */
export function whatsappUrl(phone: string) {
  const digits = phone.replace(/\D/g, "")
  return digits ? `https://wa.me/${digits}` : ""
}
