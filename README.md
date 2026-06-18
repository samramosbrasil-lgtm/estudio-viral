# Estúdio Viral — Rhino Center

App interno de pré-produção de reels do Dr. Edson Freitas. Pega um reel que viralizou,
faz engenharia reversa da retenção, adapta o roteiro pra rinoplastia (com o tom AAA das
suas regras de marca) e monta um storyboard com sugestão de B-roll — pronto pro editor.

> Este é código **seu**, standalone. Não depende do Base44 nem de SDK de terceiros.
> O frontend é React + Vite; a IA roda pela API da Claude via um proxy local que
> mantém a sua chave fora do browser.

## Rodando no VS Code

1. **Pré-requisito:** Node.js 18 ou superior. Cheque com `node -v`.
2. Abra a pasta no VS Code (`File → Open Folder`).
3. No terminal integrado (`Ctrl+'`):
   ```bash
   npm install
   ```
4. Configure a chave da API:
   - Renomeie `.env.example` para `.env`
   - Cole sua chave (https://console.anthropic.com/settings/keys):
     ```
     ANTHROPIC_API_KEY=sk-ant-...
     ```
5. Suba o app:
   ```bash
   npm run dev
   ```
   Abra o endereço que aparecer (geralmente http://localhost:5173).

## O fluxo (5 telas)

1. **Referências** — cola reels virais; ordena por score de outlier (views ÷ seguidores).
2. **Análise** — a IA identifica gancho, tema e por que o original segurou o espectador.
3. **Adaptação** — gera o roteiro adaptado pra rinoplastia seguindo as regras de marca.
4. **Storyboard** — quebra em cenas e sugere B-roll, priorizando a sua Biblioteca.
5. **Export** — roteiro final em texto puro pro teleprompter.
6. **Biblioteca** — seu acervo de B-roll próprio (tags alimentam as sugestões).

## Onde mexer

| Quero mudar… | Arquivo |
|---|---|
| As regras de marca / tom (T1–T6, AAA, CTA) | `src/prompts.js` |
| Visual (cores espresso/gold, fontes) | `src/styles.css` |
| Como os dados são salvos (hoje: localStorage) | `src/lib/store.js` |
| O modelo da Claude ou parâmetros da API | `vite.config.js` |

## Publicar na Vercel (acessar por URL)

O app já está pronto pra hospedar. Em produção, o proxy `/api/claude` vira uma função
serverless (`api/claude.js`) — a chave continua **só no servidor**, nunca no browser.
O mesmo código roda em dev (proxy do Vite) e em produção (função serverless), então o
comportamento é idêntico.

**Pela interface da Vercel (mais simples):**

1. Suba o projeto pro GitHub (`git init`, commit, push pra um repositório).
2. Em https://vercel.com → **Add New → Project** → importe o repositório.
   A Vercel detecta o Vite sozinho (build `vite build`, saída `dist`).
3. Em **Settings → Environment Variables**, adicione:
   - `ANTHROPIC_API_KEY` = sua chave `sk-ant-...`
   - (opcional) `CLAUDE_MODEL` = ex. `claude-sonnet-4-6`
4. **Deploy.** No fim, a Vercel te dá a URL pública.

**Pelo terminal (CLI):**

```bash
npm i -g vercel
vercel            # primeiro deploy (segue o assistente)
vercel env add ANTHROPIC_API_KEY   # cole a chave
vercel --prod     # publica em produção
```

> Toda vez que mudar a env var, rode um novo deploy pra ela valer.

## Notas

- **Dados:** ficam no `localStorage` do navegador (suficiente pra uso individual).
  Pra equipe/multiusuário, troque `src/lib/store.js` por um backend real (Supabase,
  Postgres, etc.) — a interface não muda.
- **Segurança:** nunca suba o arquivo `.env` (já está no `.gitignore`). Em produção a
  chave vive só nas Environment Variables da Vercel.
- **B-roll:** a qualidade da sugestão depende da Biblioteca. Banco genérico destoa do
  DNA AAA — alimente com mídia própria bem etiquetada.
