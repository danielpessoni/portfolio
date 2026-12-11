# Contexto e Objetivo do Projeto
Desenvolver um portfólio profissional multi-contexto utilizando **React, TypeScript e Tailwind CSS**. O sistema deve servir três perfis de atuação distintos (**Freela Mode**, **Dev Mode** e **Mkt Mode**) a partir de uma única base de código modular, sem duplicação de componentes, com identidade visual adaptável por rota, foco em conversão, performance e legibilidade para sistemas ATS.

O desenvolvimento deve começar pela construção da estrutura base e da **`FreelaPage`** como molde mestre para as demais rotas.

---

## 1. Arquitetura de Rotas e Controle de Contexto
Utilize `react-router-dom` (ou roteamento equivalente) com isolamento de contexto por URL:
- **`/` (`FreelaPage`)**: Abre exclusivamente no **Freela Mode**. O *switcher* de modos deve ficar oculto.
- **`/dev` (`DevPage`)**: Inicia no **Dev Mode**, mas exibe um *switcher* no Header permitindo alternar apenas entre **Dev Mode** e **Freela Mode** (ocultando completamente o Mkt Mode).
- **`/mkt` (`MktPage`)**: Abre exclusivamente no **Mkt Mode**. O *switcher* de modos deve ficar oculto.
- **`/f` (`FullPage`)**: Inicia no **Dev Mode**, mas habilita o *switcher* completo para alternar entre **Dev Mode**, **Freela Mode** e **Mkt Mode**.

**Regras de navegação:**
- Links internos de âncora devem ser relativos à rota atual.
- Clicar no logotipo do Header deve retornar para a rota raiz do contexto atual (ex.: quem está em `/mkt` volta para `/mkt`, nunca para `/`).

---

## 2. Estrutura de Pastas
Organize o diretório `src/` da seguinte forma:

```text
src/
├── data/
│   └── projects.json        # Fonte única de verdade para projetos, filtros e gráfico de stacks
├── types/
│   └── project.ts           # Interfaces TypeScript dos projetos e estatísticas
├── utils/
│   ├── validateProject.ts   # Validador que filtra apenas projetos completos/ativos
│   └── getStackStats.ts     # Calcula a frequência/percentual das stacks a partir do projects.json
├── components/              # Componentes visuais reutilizáveis e agnósticos de texto fixo
│   ├── Header.tsx           # Navegação, CTA WhatsApp e switcher condicional por rota
│   ├── Footer.tsx           # Rodapé unificado (CTA WhatsApp, LinkedIn, GitHub, redes sociais)
│   ├── Hero.tsx             # Foto central, H1 de promessa, H2 descritivo e botão CTA
│   ├── FilterMarquee.tsx    # Barra horizontal fina (marquee/slider) com itens clicáveis de filtro
│   ├── ProjectGallery.tsx   # Galeria responsiva de projetos (prints desktop/mobile) com filtro extra
│   ├── StackChart.tsx       # Gráfico de linguagens mais usadas alimentado pelo projects.json
│   ├── AccordionGrid.tsx    # Grade de cards expansíveis (tecnologias/capacidades)
│   ├── Carousel.tsx         # Slider reutilizável (certificações, benefícios, entregas)
│   └── Button.tsx           # Botão padronizado sensível ao tema ativo
├── pages/                   # Cada rota possui copy e textos personalizados escritos na própria página
│   ├── FreelaPage.tsx
│   ├── DevPage.tsx
│   ├── MktPage.tsx
│   └── FullPage.tsx
└── App.tsx
```

## 3. Fonte Única de Dados (`src/data/projects.json`) e Regras de Validação

Não faça chamadas à API externa do GitHub. Todo o conteúdo dinâmico (projetos da galeria, filtros e o gráfico de linguagens do Dev Mode) deve ser alimentado localmente pelo `projects.json`.

**Estrutura esperada por item em `projects.json`:**

- `id` (`string`) e `active` (`boolean`)
- `freelaTitle` (`string`) e `freelaDescription` (`string`)
- `freelaScopes` (`array` de `strings` — ex.: `["Landing Page + Agendamento Automatizado", "Automação WhatsApp"]`)
- `freelaNiche` (`string` — ex.: `"Barbearia"`, `"Saúde & Estética"`)
- `freelaBenefits` (`array` de `strings` — benefícios/features para o cliente e usuário final)
- `devTitle` (`string`) e `devDescription` (`string`)
- `stacks` (`array` de `strings` — ex.: `["React", "TypeScript", "Tailwind CSS", "Node.js"]`)
- `repoUrl` (`string` — link do repositório)
- `deployUrl` (`string` — link do deploy)
- `images`: `{ "desktop": "caminho-ou-id-desktop", "mobile": "caminho-ou-id-mobile" }`

**Regra de Validação (`validateProject.ts`):**

Um projeto só deve ser renderizado se `active === true` e todos os campos obrigatórios (`freelaTitle`, `freelaDescription`, `devTitle`, `devDescription`, `stacks` com `>= 1` item, `repoUrl`, `deployUrl`, `images.desktop` e `images.mobile`) estiverem preenchidos. Projetos incompletos devem ser ignorados silenciosamente.

**Responsividade de Prints:**

Na galeria de projetos, exibir `images.desktop` em viewports grandes e `images.mobile` em viewports pequenas.

---

## 4. Estrutura das Seções (de cima para baixo)

- **Header:** Logo + links de navegação interna + botão CTA para WhatsApp + *switcher* condicional (apenas em `/dev` e `/f`).
- **Hero:** Layout limpo sem órbita poluída; contém foto de perfil, H1 de promessa, H2 descritivo e botão CTA principal.
- **Seção Variável 1 — Barra Horizontal Fina (`FilterMarquee`):**
  Barra compacta logo abaixo do Hero (não ocupa `100vh`), com pausa no *hover* para facilitar o clique e opção `"Todos"`.
  - **Dev Mode:** Linguagens e tecnologias dominadas + selos. Clicar em uma stack filtra/destaca os projetos correspondentes na Seção Variável 2.
  - **Freela Mode:** Escopos de entrega/soluções (ex.: `"Landing Page + Agendamento Automatizado"`). Clicar filtra os projetos por escopo na Seção Variável 2.
  - **Mkt Mode:** Áreas de atuação (Copywriting, Gestão de Ads, SEO/GEO, Criação de Sites, etc.).
- **Seção Variável 2 — Galeria Principal / Credenciais:**
  - **Dev Mode:** Galeria de projetos com prints responsivos, descritivo técnico, badges das linguagens usadas, botão para Deploy e botão para Repositório.
  - **Freela Mode:** Modelo híbrido de filtragem — exibe os projetos filtrados pelo escopo selecionado na barra superior e oferece um filtro secundário por Nicho dentro da própria galeria (com botão para limpar filtros caso uma combinação não retorne resultados). Cada card exibe print responsivo, descritivo comercial, benefícios/features para cliente e usuário e link para Deploy.
  - **Mkt Mode:** Galeria de certificações e diplomas com descritivos.
- **Seção Variável 3 — Complemento Estratégico:**
  - **Dev Mode:** Gráfico de linguagens mais utilizadas (`StackChart`), calculado dinamicamente a partir da frequência de stacks nos projetos válidos do `projects.json` (mostrando intensidade de uso). Pode ser acompanhado de grade/acordeão técnico otimizado para ATS sem citar projetos específicos.
  - **Freela Mode:** Etapas de como funciona o atendimento/entrega (`Contato WhatsApp → Reunião → Estudo de caso → Proposta → Implementação`) e benefícios para negócios.
  - **Mkt Mode:** Diferenciais, metodologias de funil ou cases da área.
- **Sobre Mim:** Seção compartilhada entre os modos apresentando história, propósito e visão multidisciplinar.
- **Footer:** Botão de chamada para o WhatsApp + links com ícones para LinkedIn, GitHub e demais redes sociais.

---

## 5. Identidade Visual e Sistema de Temas (CSS Variables + Tailwind)

Implemente temas via atributo `data-theme` (`freela`, `dev`, `mkt`) usando variáveis CSS conectadas ao Tailwind:

- **Freela Mode (`data-theme="freela"`):** Visual clean, profissional e confiável — fundo claro (`#F8FAFC` / `#FFFFFF`), textos escuros (`#0F172A`) e destaques em azul (`#2563EB` / `#0EA5E9`).
- **Dev Mode (`data-theme="dev"`):** Visual futurista / cyberpunk dark — fundo profundo (`#07080C`), superfícies escuras (`#0F111A`) com bordas translúcidas, destaques tipográficos em verde neon (`#10B981`), botões e glows em roxo vibrante (`#7C3AED`) e badges técnicos em amarelo (`#FACC15`).
- **Mkt Mode (`data-theme="mkt"`):** Visual focado em performance — fundo preto/grafite escuro (`#050706` / `#0D120F`) com destaques em verde (`#22C55E`).

---

## 6. Instrução de Execução Inicial

Comece estruturando:

- Os tokens de tema no CSS global e a configuração do Tailwind;
- Os arquivos `src/types/project.ts`, `src/utils/validateProject.ts`, `src/utils/getStackStats.ts` e um `src/data/projects.json` com 3 projetos de exemplo completos;
- Os componentes base (`Header`, `Hero`, `FilterMarquee`, `ProjectGallery`, `Footer`) e a `FreelaPage.tsx` completa funcionando como molde de layout e responsividade antes de replicar para `DevPage`, `MktPage` e `FullPage`.
