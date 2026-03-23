# 🎓 Guia do Estudante UNAMA

Projeto desenvolvido para a disciplina **Códigos de Alta Performance - Web** (UNAMA).  
Aula 4 — Frameworks Front-End | Professor: André Neto

---

## 🚀 Como rodar o projeto

### Pré-requisitos
- [Node.js](https://nodejs.org/) v18 ou superior
- npm v9 ou superior

### Passo a passo

```bash
# 1. Entre na pasta do projeto
cd guia-unama

# 2. Instale as dependências
npm install

# 3. Rode em modo desenvolvimento
npm run dev
```

Acesse no navegador: **http://localhost:5173**

### Outros comandos

```bash
npm run build    # Gera a versão de produção em /dist
npm run preview  # Pré-visualiza o build de produção
```

---

## 📁 Estrutura de Pastas

```
guia-unama/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.tsx          ← Entry point da aplicação
    ├── App.tsx           ← Componente raiz (monta todas as seções)
    ├── index.css         ← Diretivas do Tailwind CSS
    │
    ├── types/
    │   └── index.ts      ← Interfaces TypeScript (ServiceItem, CalendarEvent, FAQ)
    │
    ├── data/
    │   ├── services.ts   ← Dados e cores dos serviços
    │   ├── calendar.ts   ← Dados e cores do calendário
    │   ├── faqs.ts       ← Dados das perguntas frequentes
    │   └── links.ts      ← Dados dos links úteis
    │
    ├── components/       ← Componentes reutilizáveis
    │   ├── Header.tsx    ← Navegação sticky com menu mobile
    │   ├── Hero.tsx      ← Banner de boas-vindas
    │   ├── ServiceCard.tsx ← Card expansível de serviço
    │   ├── FAQItem.tsx   ← Item accordion do FAQ
    │   └── Footer.tsx    ← Rodapé
    │
    └── pages/            ← Seções da página (usam componentes + dados)
        ├── ServicesSection.tsx  ← Grid de serviços com filtro por tag
        ├── CalendarSection.tsx  ← Calendário acadêmico com filtro
        ├── LinksSection.tsx     ← Grid de links úteis
        └── FAQSection.tsx       ← Seção de dúvidas frequentes
```

---

## ✅ Requisitos Técnicos Atendidos

| Requisito | Como foi implementado |
|---|---|
| Mínimo 2 componentes | 9 componentes no total (`Header`, `Hero`, `ServiceCard`, `FAQItem`, `Footer` + 4 seções) |
| Gerenciamento de estado | `useState` em `ServicesSection` (filtro), `CalendarSection` (filtro), `ServiceCard` (expansão), `FAQItem` (accordion), `Header` (menu mobile) |
| Renderização dinâmica | `.filter().map()` em `ServicesSection` e `CalendarSection` |
| Interação com usuário | Filtros clicáveis, cards expansíveis, accordion FAQ, navegação suave |

---

## 🛠️ Tecnologias

- **React 18** — Biblioteca de componentes
- **TypeScript** — Tipagem estática
- **Tailwind CSS** — Estilização utilitária
- **Vite** — Build tool e dev server
