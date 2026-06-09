const a="22871076969";function t(e){return`https://wa.me/${a}?text=${encodeURIComponent(e)}`}function s(e){return new Intl.NumberFormat("fr-FR").format(e)+" FCFA"}function r(e){return["Bonjour La Maison Palmeira, je souhaite réserver une table.",`Nom: ${e.nom}`,e.tel?`Téléphone: ${e.tel}`:null,`Date: ${e.date}`,`Heure: ${e.heure}`,`Nombre de personnes: ${e.nb}`,e.occasion?`Occasion: ${e.occasion}`:null,e.notes?`Notes: ${e.notes}`:null,"Merci!"].filter(Boolean).join(`
`)}function i(e){const n=["Bonjour La Maison Palmeira, voici ma commande:"];return e.items.forEach(o=>n.push(`- ${o.qty}x ${o.name} — ${o.price*o.qty} FCFA`)),n.push(`Total: ${e.total} FCFA`),e.table&&n.push(`Table: ${e.table}`),e.customerName&&n.push(`Nom: ${e.customerName}`),n.push("Merci!"),n.join(`
`)}function u(e){return`Bonjour La Maison Palmeira,
Je suis ${e.nom}.
${e.message}`}export{u as c,s as f,i as o,r,t as w};
