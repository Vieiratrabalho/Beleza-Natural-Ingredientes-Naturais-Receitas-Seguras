export const CHECKOUT_URL =
  'https://pay.kursinha.com/c/6a841fa70c311a8001388e0c';

export const ASSETS = {
  hero: '/src/assets/images/hero_beleza_natural_1796856500080.jpg',
  bookMockup: '/src/assets/images/book_mockup_marble_1796856500065.jpg',
  rosto: '/src/assets/images/cat_rosto_facial_1796856500021.jpg',
  corpo: '/src/assets/images/cat_corpo_scrub_1796856500297.jpg',
  maos: '/src/assets/images/cat_maos_pes_1796856500416.jpg',
  labios: '/src/assets/images/cat_labios_balm_1796856500565.jpg',
  reviewBlackWoman: '/src/assets/images/review_black_woman_1796856862069.jpg',
  reviewWhiteMan: '/src/assets/images/review_white_man_1796856862434.jpg',
  reviewBrownWoman: '/src/assets/images/review_brown_woman_1796856862145.jpg',
  reviewBlackMan: '/src/assets/images/review_black_man_1796856862425.jpg',
  reviewWhiteWoman: '/src/assets/images/review_white_woman_1796856863333.jpg',
  reviewBrownMan: '/src/assets/images/review_brown_man_1796856862872.jpg',
} as const;

export interface PainPointItem {
  id: string;
  icon: 'help' | 'warning' | 'eco';
  title: string;
  text: string;
}

export const PAIN_POINTS: PainPointItem[] = [
  {
    id: 'start',
    icon: 'help',
    title: 'Não sabe por onde começar?',
    text: 'Sente-se sobrecarregada com tanta informação e produtos caros que prometem milagres?',
  },
  {
    id: 'risk',
    icon: 'warning',
    title: 'Tem receio de arriscar?',
    text: 'Medo de usar ingredientes inadequados ou preparos que não são seguros para o seu tipo de pele?',
  },
  {
    id: 'simple',
    icon: 'eco',
    title: 'Quer uma rotina simples?',
    text: 'Busca por soluções acessíveis que respeitem o meio ambiente e o seu tempo?',
  },
];

export interface GuideFeature {
  id: string;
  icon: 'spa' | 'book' | 'list' | 'self' | 'shield' | 'sparkles';
  title: string;
  text: string;
}

export const GUIDE_FEATURES: GuideFeature[] = [
  {
    id: 'ingredients',
    icon: 'spa',
    title: 'Ingredientes Naturais',
    text: 'Conheça o poder das plantas e óleos vegetais no seu estado mais puro.',
  },
  {
    id: 'recipes',
    icon: 'book',
    title: '50 Receitas Práticas',
    text: 'Uma coleção completa do rosto aos pés, explicadas minuciosamente.',
  },
  {
    id: 'steps',
    icon: 'list',
    title: 'Passo a Passo',
    text: 'Instruções claras para você não errar nenhuma mistura ou aplicação.',
  },
  {
    id: 'routine',
    icon: 'self',
    title: 'Rotina de Autocuidado',
    text: 'Dicas de como integrar as receitas em um momento só seu.',
  },
  {
    id: 'safety',
    icon: 'shield',
    title: 'Cuidados e Segurança',
    text: 'Guia de conservação e testes de sensibilidade indispensáveis.',
  },
  {
    id: 'glow',
    icon: 'sparkles',
    title: 'Beleza Natural',
    text: 'Resgate o brilho da sua pele de forma sustentável e saudável.',
  },
];

export interface RecipeSample {
  title: string;
  skinType: string;
  prepTime: string;
  ingredients: string[];
  steps: string[];
  safetyTip: string;
}

export interface CategoryCard {
  id: string;
  name: string;
  count: string;
  img: string;
  alt: string;
  sample: RecipeSample;
}

export const CATEGORIES: CategoryCard[] = [
  {
    id: 'rosto',
    name: 'ROSTO',
    count: '20 receitas',
    img: ASSETS.rosto,
    alt: 'Rosto sereno com pele hidratada tocado por uma folha verde',
    sample: {
      title: 'Máscara Calmante de Aveia & Mel',
      skinType: 'Pele seca, sensível ou mista',
      prepTime: '10 min',
      ingredients: [
        '2 colheres (sopa) de aveia em flocos finos',
        '1 colher (sopa) de mel puro',
        '1 colher (chá) de gel de aloe vera fresco',
      ],
      steps: [
        'Misture a aveia e o gel de aloe vera até formar uma pasta macia.',
        'Acrescente o mel e mexa delicadamente com colher de madeira.',
        'Aplique no rosto limpo por 12 minutos e enxágue com água morna.',
      ],
      safetyTip:
        'Realize o teste de sensibilidade no antebraço 24h antes da primeira aplicação.',
    },
  },
  {
    id: 'corpo',
    name: 'CORPO',
    count: '15 receitas',
    img: ASSETS.corpo,
    alt: 'Pessoa aplicando esfoliante natural no braço',
    sample: {
      title: 'Esfoliante Nutritivo de Aveia & Óleo de Coco',
      skinType: 'Todos os tipos de pele',
      prepTime: '5 min',
      ingredients: [
        '3 colheres (sopa) de aveia moída ou açúcar mascavo fino',
        '2 colheres (sopa) de óleo de coco extra virgem',
        '2 gotas de óleo essencial de lavanda (opcional)',
      ],
      steps: [
        'Combine os ingredientes secos com o óleo de coco até obter textura cremosa.',
        'Durante o banho, massageie a pele úmida em movimentos circulares suaves.',
        'Enxágue apenas com água morna para manter o filme hidratante natural.',
      ],
      safetyTip:
        'Prepare apenas a porção de uso imediato e evite aplicar sobre pele irritada.',
    },
  },
  {
    id: 'maos',
    name: 'MÃOS & PÉS',
    count: '10 receitas',
    img: ASSETS.maos,
    alt: 'Mãos cuidadas sobre mesa de madeira ao lado de lavanda seca',
    sample: {
      title: 'Banho Relaxante & Óleo Reparador de Lavanda',
      skinType: 'Áreas ressecadas e cutículas',
      prepTime: '15 min',
      ingredients: [
        '2 colheres (sopa) de óleo vegetal de amêndoas ou coco',
        '1 ramo pequeno de lavanda seca macerada',
        '1 colher (chá) de mel puro',
      ],
      steps: [
        'Aqueça levemente o óleo em banho-maria morno (sem ferver) com a lavanda.',
        'Deixe amornar, coe e misture uma pequena porção ao mel na hora de usar.',
        'Massageie mãos, cutículas e calcanhares antes de dormir.',
      ],
      safetyTip:
        'Não utilize óleos essenciais puros diretamente sobre a pele sem diluição.',
    },
  },
  {
    id: 'labios',
    name: 'LÁBIOS',
    count: '5 receitas',
    img: ASSETS.labios,
    alt: 'Close de lábios saudáveis com bálsamo natural',
    sample: {
      title: 'Bálsamo Labial Reparador de Mel & Coco',
      skinType: 'Lábios ressecados',
      prepTime: '8 min',
      ingredients: [
        '1 colher (chá) de óleo de coco sólido',
        '1/2 colher (chá) de mel puro',
        '1/2 colher (chá) de manteiga de karité',
      ],
      steps: [
        'Derreta a manteiga de karité e o óleo de coco em recipiente limpo no banho-maria.',
        'Retire do calor e incorpore o mel mexendo até esfriar e ganhar cremosidade.',
        'Armazene em pequeno pote esterilizado por até 15 dias em local fresco.',
      ],
      safetyTip:
        'Evite exposição solar direta imediata caso adicione ingredientes cítricos em outras variações.',
    },
  },
];

export interface IngredientItem {
  id: 'aloe' | 'aveia' | 'mel' | 'coco' | 'lavanda';
  name: string;
}

export const MARQUEE_INGREDIENTS: IngredientItem[] = [
  { id: 'aloe', name: 'Aloe Vera' },
  { id: 'aveia', name: 'Aveia' },
  { id: 'mel', name: 'Mel' },
  { id: 'coco', name: 'Óleo de coco' },
  { id: 'lavanda', name: 'Lavanda' },
];

export interface InsidePreview {
  id: string;
  device: 'tablet' | 'phone' | 'print';
  rotationClass: string;
  badge: string;
  title: string;
  subtitle: string;
  categoryId: string;
}

export const INSIDE_PREVIEWS: InsidePreview[] = [
  {
    id: 'inside-tablet',
    device: 'tablet',
    rotationClass: '-rotate-2',
    badge: 'Capítulo 01 · Rosto',
    title: 'Máscara Calmante de Aveia & Mel',
    subtitle: '20 receitas faciais por tipo de pele',
    categoryId: 'rosto',
  },
  {
    id: 'inside-phone',
    device: 'phone',
    rotationClass: 'rotate-3',
    badge: 'Capítulo 02 · Corpo',
    title: 'Esfoliante Nutritivo de Coco',
    subtitle: 'Passo a passo rápido no celular',
    categoryId: 'corpo',
  },
  {
    id: 'inside-print',
    device: 'print',
    rotationClass: '-rotate-1',
    badge: 'Guia de Segurança',
    title: 'Testes & Conservação Natural',
    subtitle: 'Regras essenciais de preparo seguro',
    categoryId: 'maos',
  },
];

export const FOR_YOU_ITEMS: string[] = [
  'Você busca uma rotina de cuidados mais natural e menos química.',
  'Você quer aprender receitas que realmente funcionam e são simples.',
  'Você valoriza o tempo de qualidade com você mesma.',
  'Você quer economizar sem abrir mão da qualidade dos produtos.',
];

export const DISCLAIMER_ITEMS: string[] = [
  'Não substitui aconselhamento médico ou dermatológico profissional.',
  'Não fazemos promessas de cura para doenças de pele ou condições crônicas.',
  'Sempre consulte um especialista antes de alterar drasticamente sua rotina de saúde.',
];

export interface SafetyPillar {
  id: string;
  icon: 'science' | 'timer' | 'block' | 'favorite';
  title: string;
  text: string;
}

export const SAFETY_PILLARS: SafetyPillar[] = [
  {
    id: 'test',
    icon: 'science',
    title: 'Teste Primeiro',
    text: 'Sempre realize o teste de sensibilidade em uma pequena área antes do uso total.',
  },
  {
    id: 'small-batch',
    icon: 'timer',
    title: 'Pequenas Quantidades',
    text: 'Como não usamos conservantes químicos, prepare apenas o necessário para uso imediato.',
  },
  {
    id: 'avoid',
    icon: 'block',
    title: 'Evite Inadequados',
    text: 'Saiba quais ingredientes não devem ser misturados ou expostos ao sol.',
  },
  {
    id: 'respect',
    icon: 'favorite',
    title: 'Respeite sua Pele',
    text: 'Cada pele é única. Observe como a sua reage a cada novo cuidado natural.',
  },
];

export const OFFER_INCLUDES: { text: string; highlight?: boolean }[] = [
  { text: 'E-book Digital Volume 2 (PDF)' },
  { text: 'Acesso vitalício ao conteúdo' },
  { text: 'Atualizações futuras gratuitas' },
  { text: 'Inclui 3 Bônus Exclusivos', highlight: true },
];

export interface BonusItem {
  code: string;
  title: string;
  description: string;
}

export const BONUSES: BonusItem[] = [
  {
    code: 'Bônus 01',
    title: 'Checklist de Compras',
    description:
      'Saiba exatamente o que comprar na sua primeira ida à loja de produtos naturais.',
  },
  {
    code: 'Bônus 02',
    title: 'Planilha de Rotina',
    description:
      'Um guia visual para organizar quais receitas usar em cada dia da semana.',
  },
  {
    code: 'Bônus 03',
    title: 'Lista de Substitutos',
    description:
      'Não achou um ingrediente? Aprenda por qual outro você pode substituir com segurança.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'O e-book é digital ou físico?',
    answer:
      'O guia é 100% digital em formato PDF, otimizado para leitura em celulares, tablets e computadores. Você pode baixar e levar para onde quiser.',
  },
  {
    question: 'Vou gastar muito com ingredientes?',
    answer:
      'Pelo contrário! A maioria dos ingredientes como mel, aveia, coco e argila são muito mais baratos que cosméticos industriais e rendem muito mais.',
  },
  {
    question: 'Posso vender as receitas?',
    answer:
      'Este guia é para uso pessoal e educativo. Se deseja fabricar cosméticos para venda, deve seguir as normas da ANVISA e possuir um responsável técnico.',
  },
  {
    question: 'Serve para todos os tipos de pele?',
    answer:
      'Sim! O guia categoriza as receitas por tipo de pele (seca, oleosa, mista, madura) para que você escolha a melhor para a sua necessidade.',
  },
];

export interface ReviewItem {
  id: string;
  name: string;
  location: string;
  skinProfile: string;
  category: 'Rosto' | 'Corpo' | 'Mãos & Lábios';
  favoriteRecipe: string;
  duration: string;
  rating: string;
  comment: string;
  avatar: string;
  alt: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Kátia Domingos',
    location: 'Luanda',
    skinProfile: 'Pele seca e sensível',
    category: 'Rosto',
    favoriteRecipe: 'Máscara Calmante de Aveia & Mel',
    duration: '4 semanas de uso',
    rating: '5,0',
    comment:
      'Antes eu gastava muito com cremes que deixavam minha pele repuxando. Com a máscara de aveia e aloe vera do Volume 2, minha pele ficou macia e hidratada gastando quase nada.',
    avatar: ASSETS.reviewBlackWoman,
    alt: 'Foto de Kátia Domingos sorrindo com pele hidratada e natural',
  },
  {
    id: 'rev-2',
    name: 'Diogo Ferreira',
    location: 'Porto',
    skinProfile: 'Pele mista',
    category: 'Rosto',
    favoriteRecipe: 'Esfoliante Facial Suave Pós-Barba',
    duration: '6 semanas de uso',
    rating: '5,0',
    comment:
      'Nunca tinha seguido uma rotina de cuidados porque achava tudo complicado demais. O passo a passo é direto, faço o preparo em cinco minutos e a irritação pós-barba diminuiu bastante.',
    avatar: ASSETS.reviewWhiteMan,
    alt: 'Foto de Diogo Ferreira sorrindo próximo à janela com luz natural',
  },
  {
    id: 'rev-3',
    name: 'Camila Santana',
    location: 'Salvador',
    skinProfile: 'Pele normal a seca',
    category: 'Corpo',
    favoriteRecipe: 'Esfoliante Nutritivo de Coco & Aveia',
    duration: '1 mês de uso',
    rating: '5,0',
    comment:
      'A tabela de substitutos e a planilha de rotina salvaram meu dia a dia. Hoje preparo pequenas quantidades frescas no fim de semana e sinto a pele do corpo muito mais luminosa.',
    avatar: ASSETS.reviewBrownWoman,
    alt: 'Foto de Camila Santana sorrindo em ambiente iluminado com plantas',
  },
  {
    id: 'rev-4',
    name: 'Mateus Baptista',
    location: 'Benguela',
    skinProfile: 'Pele oleosa',
    category: 'Corpo',
    favoriteRecipe: 'Gel Refrescante de Aloe Vera',
    duration: '5 semanas de uso',
    rating: '4,9',
    comment:
      'Gostei muito da parte de segurança e testes de sensibilidade antes de aplicar qualquer mistura. Os ingredientes são fáceis de achar no mercado local e rendem várias aplicações.',
    avatar: ASSETS.reviewBlackMan,
    alt: 'Foto de Mateus Baptista sorrindo com camisa de linho bege',
  },
  {
    id: 'rev-5',
    name: 'Helena Vasconcelos',
    location: 'Lisboa',
    skinProfile: 'Pele madura',
    category: 'Mãos & Lábios',
    favoriteRecipe: 'Óleo Reparador de Lavanda para Mãos',
    duration: '2 meses de uso',
    rating: '5,0',
    comment:
      'Minhas mãos e lábios ressecavam muito no tempo seco. O bálsamo de mel com óleo de coco e o banho de lavanda devolveram o conforto logo na primeira semana.',
    avatar: ASSETS.reviewWhiteWoman,
    alt: 'Foto de Helena Vasconcelos sorrindo em poltrona próxima à janela',
  },
  {
    id: 'rev-6',
    name: 'Rafael Mendes',
    location: 'Recife',
    skinProfile: 'Pele mista a oleosa',
    category: 'Mãos & Lábios',
    favoriteRecipe: 'Bálsamo Labial de Mel & Karité',
    duration: '3 semanas de uso',
    rating: '5,0',
    comment:
      'Achei que receitas caseiras não tinham critério, mas o guia explica exatamente o que evitar ao sol e como conservar tudo limpo. Vale cada kwanza investido.',
    avatar: ASSETS.reviewBrownMan,
    alt: 'Foto de Rafael Mendes sorrindo segurando uma xícara ao lado da janela',
  },
];
