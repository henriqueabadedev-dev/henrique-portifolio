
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
  gallery?: { src: string; alt: string; caption?: string }[];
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
    gallery: [
      {
        src: "/1760222520300-_1_ (2).png",
        alt: "Dashboard de lucro e estoque em ECharts do sistema ERP/PDV",
        caption: "Dashboard operacional — vendas, lucro e alertas de estoque",
      },
      {
        src: "/estoque-landing.png",
        alt: "Tela inicial do sistema Flux Stock em produção",
        caption: "Página inicial da aplicação publicada (Flux Stock)",
      },
    ],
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
    imageUrl: "/rk-control-login.png",
    imageAlt: "Interface atualizada do RK control em produção",
    gallery: [
      {
        src: "/rk-control-login.png",
        alt: "Tela inicial do RK control em produção (rk-control-1.vercel.app)",
        caption: "Interface atualizada em produção (rk-control-1.vercel.app)",
      },
    ],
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
  {
    number: "03",
    slug: "booking-system",
    title: "Sistema de Agendamento",
    kind: "Produto web · Portal & Painel Admin",
    description:
      "Sistema full-stack de agendamento com Portal do Cliente, Painel Administrativo em tempo real e API dedicada para reservas, horários e gestão de atendimentos.",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Motion",
      "API Routes",
    ],
    visual: "health",
    imageUrl: "/projects/booking-1.png",
    imageAlt: "Interface do sistema de agendamento com portal do cliente e painel admin",
    gallery: [
      {
        src: "/projects/booking-1.png",
        alt: "Tela inicial do Portal do Cliente no Sistema de Agendamento",
        caption: "Portal do Cliente — apresentação e acesso rápido ao agendamento",
      },
      {
        src: "/projects/booking-2.png",
        alt: "Seleção de especialista, data, horário e resumo com Pix no Sistema de Agendamento",
        caption: "Fluxo interativo — escolha de especialista, horário e resumo em tempo real",
      },
      {
        src: "/projects/booking-3.png",
        alt: "Consulta de status da reserva por protocolo no Sistema de Agendamento",
        caption: "Consulta de reserva por protocolo em tempo real",
      },
      {
        src: "/projects/booking-4.png",
        alt: "Painel Administrativo com KPIs e fila de solicitações no Sistema de Agendamento",
        caption: "Painel Admin — KPIs, filtros por status e gestão de reservas",
      },
    ],
    code: "https://github.com/henriqueabadedev-dev/booking-system",
    live: "",
    details: {
      problem:
        "Negócios baseados em atendimento com hora marcada perdem agendamentos e tempo operacional quando dependem apenas de mensagens manuais para confirmar horários.",
      solution:
        "Desenvolvi uma aplicação com rotas de API (/api/bookings), Portal do Cliente para escolha de serviços e horários e Painel Admin (/admin) com atualização em tempo real, além de alternância rápida entre visões de cliente e administrador.",
      learnings: [
        "Sincronizar o estado entre o portal público de reservas e o painel administrativo via API.",
        "Estruturar fluxos claros de seleção de serviço, data e confirmação sem atrito para o usuário.",
        "Usar animações com Motion para dar feedback imediato nas transições de etapa.",
      ],
    },
  },
  {
    number: "04",
    slug: "whatsapp-catalog",
    title: "Catálogo Online + WhatsApp",
    kind: "E-commerce · Vitrine & Sacola Inteligente",
    description:
      "Catálogo online de moda com vitrine editorial, destaque de ofertas, detalhes de produto em drawer, sacola inteligente e envio do pedido estruturado direto no WhatsApp.",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Motion",
      "WhatsApp",
    ],
    visual: "retail",
    imageUrl: "/projects/catalog-1.png",
    imageAlt: "Vitrine do catálogo online de moda com pedido via WhatsApp",
    gallery: [
      {
        src: "/projects/catalog-1.png",
        alt: "Hero da vitrine de moda do Catálogo Online + WhatsApp",
        caption: "Vitrine principal — coleção e busca rápida",
      },
      {
        src: "/projects/catalog-2.png",
        alt: "Grade de produtos com filtros por categoria, tamanho e cores",
        caption: "Catálogo interativo com filtros e seleção de cores",
      },
      {
        src: "/projects/catalog-3.png",
        alt: "Drawer de detalhes do produto com tamanho, cor e envio no WhatsApp",
        caption: "Drawer de detalhes da peça — tamanho, cor e quantidade",
      },
      {
        src: "/projects/catalog-4.png",
        alt: "Sacola inteligente com resumo de pagamento e envio para o WhatsApp",
        caption: "Sacola inteligente — resumo com Pix e pedido direto no WhatsApp",
      },
    ],
    code: "https://github.com/henriqueabadedev-dev/whatsapp-catalog",
    live: "",
    details: {
      problem:
        "Lojas de moda que vendem pelo WhatsApp precisam apresentar coleções com visual profissional e receber pedidos organizados, sem obrigar o cliente a passar por um checkout complexo.",
      solution:
        "Criei uma vitrine responsiva com hero editorial, grade filtrável de produtos, seção de oferta em destaque, drawer de detalhes por peça e sacola inteligente que calcula o resumo e envia o pedido formatado diretamente para o WhatsApp da loja.",
      learnings: [
        "Equilibrar estética editorial com fluxo rápido de compra em dispositivos móveis.",
        "Modelar sacola persistente com drawers interativos e cálculo imediato de itens.",
        "Reduzir o atrito entre descoberta do produto e fechamento do pedido via WhatsApp.",
      ],
    },
  },
  {
    number: "05",
    slug: "studio-portfolio",
    title: "Studio Portfolio Flagship",
    kind: "Institucional · Agência & Tecnologia",
    description:
      "Site institucional flagship para estúdios digitais, agências e empresas de tecnologia, com vitrine de trabalhos selecionados, estudo de caso em drawer e modal de orçamento.",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Motion",
    ],
    visual: "finance",
    imageUrl: "/projects/studio-1.png",
    imageAlt: "Interface do site institucional Studio Portfolio Flagship",
    gallery: [
      {
        src: "/projects/studio-1.png",
        alt: "Hero institucional do Studio Portfolio Flagship",
        caption: "Hero institucional — posicionamento e showreel",
      },
      {
        src: "/projects/studio-2.png",
        alt: "Seção Obras Selecionadas com filtros por categoria",
        caption: "Obras selecionadas — grade filtrável de projetos",
      },
      {
        src: "/projects/studio-3.png",
        alt: "Drawer interativo de estudo de caso no Studio Portfolio",
        caption: "Estudo de caso completo em drawer lateral",
      },
      {
        src: "/projects/studio-4.png",
        alt: "Modal de solicitação de proposta e orçamento",
        caption: "Modal interativo para iniciar um novo projeto",
      },
    ],
    code: "https://github.com/henriqueabadedev-dev/studio-portfolio",
    live: "",
    details: {
      problem:
        "Estúdios digitais e agências precisam comunicar posicionamento, método e cases de forma marcante, convertendo visitantes em reuniões de projeto.",
      solution:
        "Construí uma experiência institucional com hero de impacto, seção de trabalhos selecionados, drawer interativo para estudos de caso, apresentação de disciplinas e método, e modal de solicitação de orçamento.",
      learnings: [
        "Organizar narrativa visual e hierarquia tipográfica para páginas institucionais de alto padrão.",
        "Apresentar estudos de caso em drawers sem tirar o usuário do fluxo principal.",
        "Estruturar componentes modulares reutilizáveis em Next.js 16 com Motion.",
      ],
    },
  },
];
