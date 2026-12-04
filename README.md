# Portfólio multi-contexto

Portfólio em React, TypeScript, Vite e Tailwind CSS, com experiências Freela, Dev e Mkt.

## Executar localmente

```bash
npm install
npm run dev
```

Para validar a versão de produção:

```bash
npm run build
npm run preview
```

## Rotas

- `/` — Freela, sem seletor de contexto.
- `/dev` — começa em Dev e permite alternar entre Dev e Freela.
- `/mkt` — Marketing, sem seletor de contexto.
- `/f` — começa em Dev e permite alternar entre os três contextos.

## Personalização

Os projetos, filtros e estatísticas técnicas são mantidos em `src/data/projects.json`. Cada item ativo precisa conter os campos obrigatórios definidos em `src/types/project.ts`; os incompletos ou inativos não aparecem. As imagens locais de demonstração ficam em `public/projects/`.

Os projetos e URLs incluídos são exemplos para personalizar. Atualize também os links de WhatsApp e redes sociais em `src/components/Header.tsx` e `src/components/Footer.tsx`, e substitua as credenciais de exemplo em `src/pages/MktPage.tsx` por informações verificáveis antes de publicar.
