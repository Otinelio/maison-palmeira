export const WHATSAPP_NUMBER = "22871076969";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatPrice(n: number) {
  return new Intl.NumberFormat("fr-FR").format(n) + " FCFA";
}

export function reservationMessage(d: {
  nom: string; date: string; heure: string; nb: string;
  tel?: string; occasion?: string; notes?: string;
}) {
  const lines = [
    "Bonjour La Maison Palmeira, je souhaite réserver une table.",
    `Nom: ${d.nom}`,
    d.tel ? `Téléphone: ${d.tel}` : null,
    `Date: ${d.date}`,
    `Heure: ${d.heure}`,
    `Nombre de personnes: ${d.nb}`,
    d.occasion ? `Occasion: ${d.occasion}` : null,
    d.notes ? `Notes: ${d.notes}` : null,
    "Merci!",
  ].filter(Boolean);
  return lines.join("\n");
}

export function orderMessage(d: {
  items: { name: string; qty: number; price: number }[];
  total: number;
  table?: string;
  customerName?: string;
}) {
  const lines = ["Bonjour La Maison Palmeira, voici ma commande:"];
  d.items.forEach(i => lines.push(`- ${i.qty}x ${i.name} — ${i.price * i.qty} FCFA`));
  lines.push(`Total: ${d.total} FCFA`);
  if (d.table) lines.push(`Table: ${d.table}`);
  if (d.customerName) lines.push(`Nom: ${d.customerName}`);
  lines.push("Merci!");
  return lines.join("\n");
}

export function contactMessage(d: { nom: string; message: string }) {
  return `Bonjour La Maison Palmeira,\nJe suis ${d.nom}.\n${d.message}`;
}
