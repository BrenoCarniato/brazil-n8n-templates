const TOKEN = process.env.APIFY_TOKEN;
if (!TOKEN) {
  throw new Error('Defina a variavel de ambiente APIFY_TOKEN antes de executar.');
}

async function runActor(actorSlug, payload) {
  const url = `https://api.apify.com/v2/acts/${actorSlug}/run-sync-get-dataset-items?token=${TOKEN}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

const tenders = await runActor('brenocarniato~pncp-licitacoes-radar', {
  daysBack: 3,
  modalities: ['6', '8'],
  states: ['SP'],
  onlyOpenForProposals: true,
  includeItems: true,
  includeDocuments: true,
  maxItems: 5,
});

console.log(`Editais PNCP abertos encontrados: ${tenders.length}`);
for (const t of tenders) {
  console.log(`- ${t.agencyName} (${t.city}/${t.state}) | R$ ${t.estimatedValueBrl} | ${t.portalUrl}`);
}
