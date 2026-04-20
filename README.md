# Ortobom Finance ERP

Projeto profissional em **React + Vite**, com visual de ERP moderno, pronto para publicar no **Cloudflare Pages** e preparado para integrar com **Google Sheets via Google Apps Script**.

## O que já vem pronto

- Dashboard executivo
- Fluxo de caixa com filtros
- Tela de lançamentos
- DRE consolidado
- DRE por loja
- Painel de caixa
- Configurações de arquitetura
- Camada de serviços pronta para Google Sheets
- Fallback local para demonstração e operação inicial

## Arquitetura recomendada

### Frontend
- React + Vite
- Recharts para gráficos
- React Router para navegação
- CSS próprio com visual corporativo premium

### Base de dados inicial
- Google Sheets como base operacional
- Google Apps Script como API REST simples

### Evolução futura
- Substituir apenas a camada `src/services/` por Firebase, Supabase ou backend próprio
- Manter as páginas, componentes e regras de negócio

## Estrutura do projeto

```bash
ortobom-finance-erp/
  apps-script/
    Code.gs
  src/
    components/
    hooks/
    layouts/
    lib/
    pages/
    services/
    data/mock-erp.json
  .env.example
  index.html
  package.json
  vite.config.js
```

## Como rodar localmente

```bash
npm install
npm run dev
```

Depois abra o endereço mostrado no terminal.

## Como publicar no Cloudflare Pages

1. Envie esta pasta para um repositório no GitHub.
2. No Cloudflare Pages, clique em **Create project**.
3. Conecte o repositório.
4. Use estas configurações:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Se for usar Apps Script, cadastre a variável:
   - `VITE_GAS_BASE_URL=https://SEU-WEB-APP/script`
6. Publique.

## Como conectar ao Google Sheets

1. Abra sua planilha principal no Google Sheets.
2. Vá em **Extensões > Apps Script**.
3. Cole o conteúdo de `apps-script/Code.gs`.
4. Ajuste os nomes das abas se necessário.
5. Clique em **Deploy > New deployment > Web app**.
6. Permita acesso e copie a URL final.
7. No frontend, crie um arquivo `.env` com:

```bash
VITE_GAS_BASE_URL=https://SEU-ENDERECO-DO-WEB-APP
```

## Regras refletidas no projeto

- **Movimentação Financeira** não entra no DRE.
- **CMV** usa a lógica do `Config_CMV`.
- **Venda à vista** entra e sai do caixa sem afetar resultado.
- **DRE** segue a estrutura:
  - Receita Total
  - (-) Impostos
  - Receita Líquida
  - (-) CMV
  - Lucro Bruto
  - (-) Despesas Operacionais
  - (-) Financeiro
  - EBITDA
  - (-) Pró-labore
  - Resultado Final

## Observação importante

Nesta entrega, o app já vem com uma **base real espelhada do workbook enviado** em `src/data/mock-erp.json`, o que permite abrir o sistema já com dados de demonstração alinhados à sua estrutura atual. Quando você conectar o Apps Script, ele passa a usar Google Sheets como fonte principal.


## Integração local com Google Sheets

Esta versão já vem com proxy local do Vite para evitar erro de CORS com o Apps Script.
Basta manter o arquivo `.env` na raiz e rodar `npm run dev`.

Se trocar a implantação do Apps Script, altere apenas `VITE_GAS_BASE_URL` no `.env` e reinicie o servidor.


## Integração local com Google Sheets
Esta versão usa um proxy local do próprio Vite em `/api/gas`. Isso evita os bloqueios de CORS e redirects do Apps Script no navegador. Basta manter o `.env` com `VITE_GAS_BASE_URL` apontando para a URL `.../exec` da sua implantação e rodar `npm run dev`.
