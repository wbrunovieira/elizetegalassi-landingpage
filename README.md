# Elizete Galassi | Advocacia Criminal

Landing page (rascunho) para a advogada criminalista Elizete Galassi, Ituverava-SP.

- **Stack:** Next.js 16 (App Router, export estático), Tailwind CSS 4, Motion.
- **Hospedagem:** Cloudflare Workers Static Assets em `https://elizetegalassi.wbdigitalsolutions.com`.

## Rodar localmente

```bash
npm install
npm run dev        # http://localhost:3000
```

## Publicar

```bash
env -u CF_API_TOKEN -u CLOUDFLARE_API_TOKEN npm run deploy
```

## Placeholders a validar

- Número da OAB (`site.oab` em `src/lib/site.ts`).
- Áreas de atuação foram montadas a partir da bio do Instagram (`src/components/areas.tsx`).
- Confirmar se o WhatsApp é o mesmo número da ficha do Google.

Conteúdo informativo, conforme o Provimento 205/2021 do CFOAB.

Desenvolvido por WB Digital Solutions.
