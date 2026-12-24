
export type Project = {
  number: string;
  slug: string;
  title: string;
  kind: string;
  description: string;
  stack: string[];
  code: string;
  live: string;
  imageUrl: string;
  imageAlt: string;
  featured?: boolean;
  status?: string;
  worksNote?: string;
  visual: "retail" | "health" | "finance";
  details: {
    problem: string;
    solution: string;
    learnings: string[];
    sources?: string[];
  };
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "sistema-de-estoque",
    title: "Sistema de Gestão Comercial (ERP/PDV)",
    kind: "Freelance · Em produção há ~1 ano (Ago/2025 – Atual)",
    description:
      "Sistema comercial desenvolvido ponta a ponta para uma loja física real, em operação há cerca de 1 ano. Controla vendas, estoque, produtos, usuários e fornecedores, com QR Code Pix, leitura de código de barras e dashboards em ECharts.",
    stack: [
      "Fastify",
      "Prisma",
      "PostgreSQL",
      "JWT & RBAC",
      "ECharts",
      "Docker",
    ],
    featured: true,
    visual: "retail",
    imageUrl: "/1760222520300-_1_ (2).png",
    imageAlt: "Dashboard do sistema de controle de estoque",
    code: "https://github.com/henriqueabadedev-dev/backend-projeto-estoque",
    live: "https://frontend-projeto-estoque.vercel.app",
    details: {
      problem:
        "Uma loja física precisava substituir o controle manual em papel e centralizar estoque, vendas e lucro em um único sistema, adequado à rotina do negócio.",
      solution:
        "Desenvolvi uma aplicação completa ponta a ponta: back-end em Node.js, Fastify, Prisma ORM e PostgreSQL com autenticação JWT e controle de permissões (RBAC), integração de QR Code para Pix, leitura de código de barras nas vendas e consulta pela API ViaCEP. No front-end em React, criei dashboards em ECharts (lucro, fluxo de caixa, curva de produtos, maiores clientes e alertas de estoque). Tudo roda em containers Docker numa VPS Hostinger há cerca de 1 ano.",
      learnings: [
        "Entender o fluxo de trabalho do cliente antes de definir a solução.",
        "Levar uma aplicação do desenvolvimento até a operação real: deploy com Docker e manutenção em produção.",
        "Evoluir o sistema continuamente a partir do feedback de quem usa no dia a dia.",
      ],
    },
  },
  {
    number: "02",
    slug: "saudedela",
    title: "SaúdeDela",
    kind: "Feira de ciências · IFBA",
    description:
      "Plataforma sobre saúde da mulher criada para a feira de ciências “Ciência Delas”. Reúne acompanhamento de ciclo e sintomas, dashboard com dados abertos e um chatbot educativo com RAG.",
    stack: [
      "Next.js",
      "TypeScript",
      "RAG",
      "LLMs",
      "Dados abertos",
    ],
    visual: "health",
    imageUrl: "/WhatsApp Image 2026-11-16 at 15.25.30.jpeg",
    imageAlt: "Interface da plataforma SaúdeDela",
    code: "https://github.com/rickdev8/saudedela-back",
    live: "https://saudedela.vercel.app",
    details: {
      problem:
        "Criar, para a feira de ciências do IFBA, uma experiência acessível sobre saúde da mulher, conectando informação educativa e dados públicos.",
      solution:
        "A plataforma permite registrar ciclo e sintomas, identifica padrões a partir do histórico (com um insight que se atualiza a cada novo registro), apresenta um dashboard estatístico e responde dúvidas por um chatbot educativo com RAG. A base estatística usa apenas fontes públicas, e a identidade visual própria trabalha com tons de rosa e vinho.",
      learnings: [
        "Aplicar tecnologia a um tema de impacto social, com cuidado na forma de apresentar as informações.",
        "Usar RAG para que o chatbot responda com base em fontes de referência.",
        "Transformar dados abertos de saúde em uma experiência fácil de entender.",
      ],
      sources: [
        "DATASUS",
        "PNS / IBGE",
        "OMS",
        "Febrasgo",
      ],
    },
  },
  {
    number: "03",
    slug: "rk-control",
    title: "RK control",
    kind: "Produto próprio · Full Stack & IA",
    description:
      "Plataforma de gestão financeira pessoal com dashboard em tempo real, entrada inteligente por texto ou comprovante, orçamentos, metas e assistente financeiro com IA para consultas em linguagem natural.",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Express 5",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Vitest",
      "Docker",
      "IA",
    ],
    visual: "finance",
    imageUrl: "/Design sem nome (5).png",
    imageAlt: "Interface do RK control, sistema de gestão financeira com IA",
    code: "https://github.com/henriqueabadedev-dev/rk-control-1",
    live: "https://rk-control-1.vercel.app",
    details: {
      problem:
        "Controlar finanças pessoais exige registrar gastos rapidamente, acompanhar limites por categoria e entender para onde o dinheiro está indo sem depender de planilhas manuais.",
      solution:
        "Construí o RK control de ponta a ponta: front-end em Next.js 16, React 19, TypeScript e Recharts com tema claro/escuro e proxy same-origin, integrado a uma API REST em Express 5, Prisma, PostgreSQL (Supabase) e Redis. O sistema conta com dashboard e índice de saúde financeira, transações com paginação server-side e exportação CSV, entrada inteligente por texto ou foto de comprovante, orçamentos, metas, insights de IA com busca semântica e autenticação com JWT, rotação de refresh tokens em cookie HttpOnly e Argon2id.",
      learnings: [
        "Garantir integridade monetária com NUMERIC(14,2) e bloqueio pessimista em operações concorrentes.",
        "Implementar autenticação segura com accessToken em memória, refresh token rotation e proteção contra força bruta.",
        "Aplicar IA sobre cálculos reais do banco de dados, com cache por hash, busca semântica e failover entre chaves.",
      ],
    },
  },
];
