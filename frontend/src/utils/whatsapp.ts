export function normalizePhone(value: string): string {
  return value.replace(/\D/g, "");
}

export function hasWhatsApp(value: string): boolean {
  const number = normalizePhone(value);
  return number.length >= 10 && number.length <= 15;
}

export function openWhatsApp(phone: string, message: string): boolean {
  if (!hasWhatsApp(phone)) return false;
  const url = `https://wa.me/${normalizePhone(phone)}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  return true;
}

export function formatMoney(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function whatsappLink(phone: string, message: string): string | null {
  if (!hasWhatsApp(phone)) return null;
  return `https://wa.me/${normalizePhone(phone)}?text=${encodeURIComponent(message)}`;
}
