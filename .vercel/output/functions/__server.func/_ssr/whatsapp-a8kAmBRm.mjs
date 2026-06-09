const WHATSAPP_NUMBER = "22871076969";
function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
function formatPrice(n) {
  return new Intl.NumberFormat("fr-FR").format(n) + " FCFA";
}
function reservationMessage(d) {
  const lines = [
    "Bonjour La Maison Palmeira, je souhaite réserver une table.",
    `Nom: ${d.nom}`,
    d.tel ? `Téléphone: ${d.tel}` : null,
    `Date: ${d.date}`,
    `Heure: ${d.heure}`,
    `Nombre de personnes: ${d.nb}`,
    d.occasion ? `Occasion: ${d.occasion}` : null,
    d.notes ? `Notes: ${d.notes}` : null,
    "Merci!"
  ].filter(Boolean);
  return lines.join("\n");
}
function orderMessage(d) {
  const lines = ["Bonjour La Maison Palmeira, voici ma commande:"];
  d.items.forEach((i) => lines.push(`- ${i.qty}x ${i.name} — ${i.price * i.qty} FCFA`));
  lines.push(`Total: ${d.total} FCFA`);
  if (d.table) lines.push(`Table: ${d.table}`);
  if (d.customerName) lines.push(`Nom: ${d.customerName}`);
  lines.push("Merci!");
  return lines.join("\n");
}
function contactMessage(d) {
  return `Bonjour La Maison Palmeira,
Je suis ${d.nom}.
${d.message}`;
}
export {
  contactMessage as c,
  formatPrice as f,
  orderMessage as o,
  reservationMessage as r,
  whatsappUrl as w
};
