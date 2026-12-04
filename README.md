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

Os projetos, filtros e estatísticas técnicas são mantidos em `src/data/projects.json`. Cada item ativo precisa conter os campos obrigatórios definidos em `src/types/project.ts`; os incompletos ou inativos não aparecem. As capturas locais ficam em `public/projects/`. Os projetos são estudos, demonstrações ou conceitos e não devem ser apresentados como trabalhos contratados.

Os cursos de Marketing e Frontend são apresentados como formação complementar, com documentos em `public/certifications/`; isso não os classifica como certificações profissionais. Atualize os links de WhatsApp e redes sociais em `src/components/Header.tsx` e `src/components/Footer.tsx` antes de publicar.
