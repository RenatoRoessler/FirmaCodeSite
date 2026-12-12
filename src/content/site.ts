// Textos e dados do site. Edite este arquivo para atualizar o conteúdo.

export const company = {
  name: "FirmaCode",
  title: "FirmaCode — Software que vira produto",
  description:
    "FirmaCode: produtos digitais próprios por assinatura, desenvolvimento sob medida e consultoria em TI.",
  url: "https://firmacode.com.br",
  email: "contato@firmacode.com.br",
  // Número com país e DDD, só dígitos (ex.: "5551999999999"). Vazio esconde o botão.
  whatsapp: "5519992215384",
  cnpj: "70.380.940/0001-39",
  locations: "Porto Alegre - Rio Grande do Sul",
};

export const whatsappUrl = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(
  "Olá! Vim pelo site da FirmaCode.",
)}`;

export const navigation = [
  { label: "Serviços", href: "#servicos" },
  { label: "Produto", href: "#produto" },
  { label: "Como trabalhamos", href: "#como" },
  { label: "Quem somos", href: "#time" },
];

export const heroStats = [
  { value: "SaaS", label: "produtos próprios" },
  { value: "Sob medida", label: "soluções personalizadas" },
  { value: "100%", label: "na nuvem" },
];

export const services = [
  {
    icon: "layers",
    featured: true,
    title: "Produtos SaaS",
    description:
      "Plataformas próprias, prontas para usar, com mensalidade acessível e evolução contínua.",
  },
  {
    icon: "code",
    title: "Software sob medida",
    description: "Sistemas web e mobile, APIs e integrações desenhadas para o seu processo.",
  },
  {
    icon: "clock",
    title: "Consultoria em TI",
    description:
      "Arquitetura, nuvem, banco de dados e boas práticas para tirar seu projeto do papel com segurança.",
  },
  {
    icon: "people",
    title: "Alocação de profissionais",
    description: "Desenvolvedores experientes para reforçar seu time, com a nossa curadoria técnica.",
  },
] as const;

export const steps = [
  {
    title: "Entender",
    description: "Conversamos com quem vive o problema antes de escrever qualquer linha de código.",
  },
  { title: "Construir", description: "Entregas curtas e frequentes, com você acompanhando cada etapa." },
  { title: "Validar", description: "Testamos com usuários reais e ajustamos o que for preciso." },
  { title: "Evoluir", description: "Suporte, hospedagem e melhorias contínuas depois do lançamento." },
];

export const strengths = [
  {
    icon: "monitor",
    title: "Ponta a ponta",
    description: "Back-end, front-end, banco de dados e infraestrutura feitos pelo mesmo time.",
  },
  {
    icon: "star",
    title: "Visão de produto",
    description: "Pensamos como dono do produto, porque também criamos e mantemos os nossos.",
  },
  {
    icon: "chat",
    title: "Atendimento próximo",
    description: "Você fala direto com quem desenvolve, sem intermediários.",
  },
  {
    icon: "shield",
    title: "Seguro e escalável",
    description: "Arquitetura multi-cliente, dados separados e servidores no Brasil.",
  },
] as const;

export const product = {
  name: "Murel",
  url: "https://murel.com.br",
  tagline: "Gestão para estacionamentos, valets e lava-rápidos",
  description:
    "Ticket 100% digital com QR Code: sem impressora e sem pedir e-mail ou telefone do cliente.",
  features: [
    "Ticket com QR Code",
    "Controle do pátio e do caixa",
    "Avulso, mensalista e conveniado",
    "Fila de serviços do lava-rápido",
  ],
  demo: [
    { plate: "ABC1D23", detail: "Avulso", status: "No pátio", highlight: true },
    { plate: "FGH4J56", detail: "Mensalista", status: "No pátio", highlight: true },
    { plate: "KLM7N89", detail: "Conveniado", status: "No pátio", highlight: true },
    { plate: "PQR0S12", detail: "Lava-rápido", status: "Na fila", highlight: false },
  ],
};

export const subjects = [
  "Produtos por assinatura",
  "Software sob medida",
  "Consultoria",
  "Alocação de profissionais",
];
