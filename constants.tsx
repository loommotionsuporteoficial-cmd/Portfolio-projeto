import { Project, Service, FAQItem, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '#hero' },
  { label: 'Quem sou eu', href: '#about' },
  { label: 'O que eu faço', href: '#services' },
  { label: 'Trabalhos', href: '#portfolio' },
  { label: 'Perguntas', href: '#faq' },
  { label: 'Contato', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: 'Landing Pages de Alta Conversão',
    description: 'Sua melhor vendedora, trabalhando 24h por dia sem pedir comissão. Foco total em transformar cliques em dinheiro no bolso.',
    icon: 'MonitorCheck'
  },
  {
    id: 2,
    title: 'Sites Institucionais',
    description: 'A autoridade que sua marca merece. Passe credibilidade imediata e mostre para o mercado que o seu negócio joga na série A.',
    icon: 'Globe'
  },
  {
    id: 3,
    title: 'Otimização & Performance',
    description: 'Ninguém gosta de site lento. Deixo seu projeto voando baixo para o Google e garantindo que o cliente não feche a aba.',
    icon: 'TrendingUp'
  },
  {
    id: 4,
    title: 'Redesign Moderno',
    description: 'Seu site parou em 2010? Eu pego o que já existe e transformo em uma máquina de vendas atual, bonita e funcional.',
    icon: 'BrainCircuit'
  },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Get Joy Food',
    category: 'Landing Page',
    image: 'https://i.ibb.co/8D7Hx386/IMG-20251210-120944.png',
    description: 'Get Joy é uma empresa que oferece comida premium e saudável para cães, feita com ingredientes naturais e pensada para melhorar a saúde e o bem-estar dos pets',
    link: 'https://getjoyfood.com/?ref=land-book.com'
  },
  {
    id: 2,
    title: 'Quantum Body',
    category: 'Website',
    image: 'https://i.ibb.co/7trV21Td/IMG-20251209-172818.png',
    description: 'Quantum Body é uma plataforma de bem-estar holístico focada em meditações guiadas e educação em consciência para transformar saúde física, mental e emocional.',
    link: 'https://www.quantumbody.io/?ref=land-book.com'
  },
  {
    id: 3,
    title: 'Aneshk design',
    category: 'Website',
    image: 'https://i.ibb.co/DHXXP1QW/IMG-20251210-183741.png',
    description: 'Portfólio profissional de Anesh, onde apresenta seus projetos de design e desenvolvimento web para demonstrar habilidades, estilo visual e atrair novos clientes.',
    link: 'https://aneshk.design/?ref=onepagelove'
  },
  {
    id: 4,
    title: 'Telescope Inspiration',
    category: 'Website',
    image: 'https://i.ibb.co/x8jSctSn/IMG-20251209-213734.png',
    description: 'O Telescope.fyi é uma plataforma de curadoria super intuitiva, onde pessoas reais compartilham suas diversas recomendações pessoais. A plataforma visa selecionar e organizar coisas legais do mundo real.',
    link: 'https://telescope.fyi/?ref=onepagelove'
  },
  {
    id: 5,
    title: 'Curso de Edição',
    category: 'Landing Page',
    image: 'https://i.ibb.co/qMyqdn9z/IMG-20251210-193824.png',
    description: 'Curso de edição de vídeo com CapCut (versão móvel), do zero ao avançado — você aprende a editar vídeos para YouTube, Instagram e TikTok usando só o celular.',
    link: 'https://jefevilanova.com.br/capcutpro'
  },
  {
    id: 6,
    title: 'Parque Aquático',
    category: 'Website',
    image: 'https://i.ibb.co/s9760Pys/IMG-20251210-195911.png',
    description: 'Acquaventura — parque aquático na Praia dos Carneiros com toboáguas, montanha-russa aquática, rio de corredeiras e piscina gigante para diversão e lazer.',
    link: 'https://www.acquaventura.com.br/'
  },
  {
    id: 7,
    title: 'Escritório de Advocacia',
    category: 'Landing Page',
    image: 'https://i.ibb.co/fzqkrt1n/IMG-20251210-192406.png',
    description: 'Escritório de advocacia que oferece serviços jurídicos em Direito Trabalhista, Previdenciário, Família, Consumidor e Defesa de Servidor Público.',
    link: 'https://machadoemedeirosadvogados.com.br/?gad_source=1&gad_campaignid=23115414136&gclid=EAIaIQobChMIlNm6noW0kQMVh0FIAB1U7gt7EAAYASAAEgLSY_D_BwE'
  },
  {
    id: 8,
    title: 'Curso de Gestão',
    category: 'Landing Page',
    image: 'https://i.ibb.co/ynrC41Jb/IMG-20251210-201304.png',
    description: 'Curso online Gestor Alta Performance — aprenda tráfego pago do zero ao avançado e domine anúncios no Google, Meta, TikTok e WhatsApp.',
    link: 'https://gestoraltaperformance.com.br/'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 1,
    question: 'Qual o valor e o prazo de entrega?',
    answer: 'Os valores são personalizados e informados exclusivamente via WhatsApp. Sobre o prazo: para Sites, o tempo máximo é de 10 dias. Para Landing Pages, a média é de 6 dias. Vale ressaltar que seu projeto pode ser entregue antes desse prazo, dependendo da fila de clientes no momento.'
  },
  {
    id: 2,
    question: 'Você cria o conteúdo (textos e imagens) ou eu preciso fornecer?',
    answer: 'Isso depende de você. Se já tiver fotos e textos prontos, ótimo. Se não tiver, eu crio tudo do zero (incluindo imagens e textos persuasivos) com base no que você me contar sobre o seu negócio. Importante: eu crio toda a copy, mas antes de tudo preciso que você me forneça as informações básicas e dados sobre o seu estabelecimento para eu ter como base e entregar seu projeto.'
  },
  {
    id: 3,
    question: 'O site vai funcionar bem no celular?',
    answer: 'Com certeza. Seja Site Institucional ou Landing Page, o desenvolvimento é focado na experiência de todos os públicos. Seu projeto será 100% responsivo e otimizado para celulares, tablets e computadores.'
  },
  {
    id: 4,
    question: 'Como funciona a hospedagem e a manutenção?',
    answer: 'Para sua tranquilidade, eu cuido de tudo. Após o pagamento do desenvolvimento, haverá o pagamento mensal de 30 em 30 dias para manter a hospedagem e a manutenção técnica do seu projeto. Os valores são detalhados no WhatsApp. Atenção: caso a mensalidade não seja paga, o projeto sai do ar automaticamente.'
  },
  {
    id: 5,
    question: 'O site será otimizado para o Google (SEO)?',
    answer: 'Sim! Estruturo todo o projeto utilizando as melhores palavras-chave e configurações técnicas para ajudar na indexação. O objetivo é que seu site tenha performance máxima para ser encontrado e bem posicionado nas buscas do Google.'
  },
  {
    id: 6,
    question: 'Posso atualizar o site sozinho depois de pronto?',
    answer: 'Para garantir a integridade, segurança e o design do projeto, a administração técnica fica 100% comigo. Você não precisará mexer em códigos ou painéis complexos: sempre que precisar de alguma alteração, basta me solicitar e eu realizo para você.'
  },
  {
    id: 7,
    question: 'Qual suporte você oferece após o lançamento?',
    answer: 'Com seu projeto online, você conta com meu suporte completo para dúvidas ou solicitações de mudanças. Estou à disposição de segunda a sexta-feira, das 07:00 às 22:00.'
  }
];

export const STATS = [
  { label: 'Anos de Experiência', value: '+3' },
  { label: 'Projetos Entregues', value: '+189' },
  { label: 'Sites Criados', value: '+105' },
  { label: 'Landing Pages', value: '+84' },
];