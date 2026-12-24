# Brazil Data APIs & Free n8n Templates (Caixa, PNCP, CNPJ, NF-e 2027, FIPE)

Templates gratuitos de **n8n**, exemplos em **Python / Node.js / cURL** e conectores prontos para **agentes de IA (MCP)** integrados à suíte de APIs brasileiras na Apify Store (sem mensalidade fixa, cobrança apenas por resultado).

Free ready-to-import **n8n workflows** and starter scripts for automating Brazilian public data: Caixa Econômica Federal real estate auctions, PNCP public procurement tenders, batch CNPJ Receita Federal enrichment, NF-e / NFC-e 2027 tax reform XML auditing, and official FIPE vehicle prices.

## APIs publicadas na Apify Store

| API / Actor | O que resolve | Link direto na Apify Store |
| --- | --- | --- |
| **Caixa Imóveis & Leilões Brasil** | 15.000+ imóveis oficiais em 27 UFs com desconto, R$/m², quartos, garagem e financiamento | https://apify.com/brenocarniato/caixa-imoveis-radar |
| **PNCP Licitações Brasil (Lei 14.133)** | Editais abertos com itens, valores unitários estimados, dias restantes e links dos PDFs | https://apify.com/brenocarniato/pncp-licitacoes-radar |
| **Consulta CNPJ em Lote + 2027** | Enriquecimento em lote com failover em 3 bases oficiais, QSA, CNAE e perfil CBS/IBS 2027 | https://apify.com/brenocarniato/cnpj-lote-radar |
| **Auditor NF-e / NFC-e XML e Chave** | Parser de XML, validação módulo 11 de chave de 44 dígitos e auditoria NCM/CFOP/CBS/IBS | https://apify.com/brenocarniato/nfe-xml-auditor |
| **Tabela FIPE Brasil + Histórico** | Preços oficiais de carros, motos e caminhões com variação de desvalorização em até 12 meses | https://apify.com/brenocarniato/fipe-veiculos-radar |

## Templates gratuitos de n8n incluídos

Importe qualquer arquivo `.json` da pasta [`workflows/`](./workflows) diretamente no seu n8n (`Workflows > Import from File`):

1. [`workflows/caixa-imoveis-daily-alert.json`](./workflows/caixa-imoveis-daily-alert.json): monitora diariamente imóveis da Caixa com mais de 40% de desconto e garagem, formatando o resumo pronto para enviar no WhatsApp, Telegram ou Slack.
2. [`workflows/pncp-licitacoes-daily-alert.json`](./workflows/pncp-licitacoes-daily-alert.json): monitora todos os dias úteis licitações abertas no PNCP filtradas por palavras-chave e UF, trazendo itens e links oficiais dos PDFs.
3. [`workflows/cnpj-enrichment-batch.json`](./workflows/cnpj-enrichment-batch.json): enriquece lotes de CNPJs via webhook ou planilha e devolve sócios (QSA), CNAEs, Simples/MEI e perfil de transição 2027.
4. [`workflows/nfe-2027-tax-audit.json`](./workflows/nfe-2027-tax-audit.json): recebe chaves de acesso (44 dígitos) ou XMLs de NF-e/NFC-e e retorna alertas fiscais automáticos de NCM, CFOP e Reforma Tributária CBS/IBS.

### Como configurar em 2 minutos

1. Crie uma conta na Apify (https://console.apify.com) e copie seu API Token em **Settings > API & Integrations**.
2. No seu n8n, defina a variável de ambiente `APIFY_TOKEN` (ou substitua `{{$env.APIFY_TOKEN}}` na URL do nó HTTP Request).
3. Ajuste os filtros (estado, cidade, palavras-chave ou lista de CNPJs) e ative o fluxo.

## Exemplos rápidos em código

- Python: [`examples/python_quickstart.py`](./examples/python_quickstart.py)
- Node.js: [`examples/node_quickstart.mjs`](./examples/node_quickstart.mjs)

### Exemplo com cURL (Imóveis da Caixa em SP com >= 40% de desconto)

```bash
curl -X POST "https://api.apify.com/v2/acts/brenocarniato~caixa-imoveis-radar/run-sync-get-dataset-items?token=SEU_APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"states":["SP"],"minDiscountPercent":40,"onlyWithGarage":true,"sortBy":"discount_desc","maxItems":20}'
```

## Uso com Agentes de IA (MCP)

Todos os 5 Actors seguem schemas estruturados de entrada e saída e podem ser conectados diretamente via servidor MCP oficial da Apify (`https://mcp.apify.com`), permitindo que agentes consultem imóveis da Caixa, editais do PNCP, CNPJs, NF-e e Tabela FIPE sob demanda.

## Licença

MIT
