import type { PortfolioStoreData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO_DATA: PortfolioStoreData = {
  config: {
    fullName: 'Herbert Ishimura Sousa',
    displayName: 'Herbert Ishimura',
    positioning:
      'Digital Designer | Product Designer | UI/UX Designer | Front-end Developer | Software Engineering Enthusiast',
    location: 'Brasil',
    photoUrl: '',
    availability: {
      enabled: false,
      label: 'Disponível para novos projetos e oportunidades',
    },
    githubUsername: import.meta.env.VITE_GITHUB_USERNAME || 'herbertis',
    featuredGithubRepos: [],
    contact: {
      email: '',
      linkedinUrl: '',
      githubUrl: `https://github.com/${import.meta.env.VITE_GITHUB_USERNAME || 'herbertis'}`,
      behanceUrl: '',
      endpointUrl: import.meta.env.VITE_CONTACT_ENDPOINT || '',
    },
  },

  education: [
    {
      id: 'edu-dev-sistemas',
      level: 'Formação Técnica',
      title: 'Técnico em Desenvolvimento de Sistemas',
      status: 'Concluído',
      pillar: 'Tecnologia',
      summary:
        'Base técnica em lógica de programação, modelagem de sistemas, banco de dados e desenvolvimento de aplicações.',
    },
    {
      id: 'edu-design-grafico-digital',
      level: 'Graduação',
      title: 'Design Gráfico e Digital',
      status: 'Concluído',
      pillar: 'Design',
      summary:
        'Pensamento visual, sistemas tipográficos, direção de arte, arquitetura de informação e experiência do usuário em meios digitais.',
    },
    {
      id: 'edu-eng-software',
      level: 'Pós-graduação',
      title: 'Engenharia de Software',
      institution: 'PUC Minas',
      status: 'Em andamento',
      pillar: 'Engenharia',
      summary:
        'Aprofundamento em arquitetura de software, engenharia de requisitos, processos ágeis e qualidade na construção de produtos digitais.',
    },
  ],

  /**
   * STRICT RULE: Zero fictional certificates.
   * Populate with verified real documents via /studio or this data file.
   */
  certificates: [],

  tools: [
    // DESIGN & PRODUCT
    {
      id: 'tool-figma',
      name: 'Figma',
      category: 'design-product',
      familiarity: 'Uso contínuo',
      note: 'Interface design, prototipação interativa, auto-layout e organização de sistemas visuais.',
      iconKey: 'figma',
    },
    {
      id: 'tool-prototyping',
      name: 'Prototipação Interativa',
      category: 'design-product',
      familiarity: 'Uso contínuo',
      note: 'Fluxos navegáveis, validação de microinterações e testes de hierarquia antes do código.',
      iconKey: 'layers',
    },
    {
      id: 'tool-design-systems',
      name: 'Design Systems',
      category: 'design-product',
      familiarity: 'Prática ativa',
      note: 'Tokens tipográficos, escalas espaciais, componentes consistentes e documentação visual.',
      iconKey: 'grid',
    },
    {
      id: 'tool-visual-creation',
      name: 'Criação Visual & Direção de Arte',
      category: 'design-product',
      familiarity: 'Uso contínuo',
      note: 'Identidade visual, composição editorial, grid assimétrico e tratamento de ativos digitais.',
      iconKey: 'compass',
    },

    // DEVELOPMENT
    {
      id: 'tool-html',
      name: 'HTML5 Semântico',
      category: 'development',
      familiarity: 'Uso contínuo',
      note: 'Estruturação acessível, SEO técnico e landmarks semânticos para experiências web.',
      iconKey: 'code',
    },
    {
      id: 'tool-css',
      name: 'CSS3 Moderno',
      category: 'development',
      familiarity: 'Uso contínuo',
      note: 'Grid, Flexbox, tipografia fluida com clamp(), custom properties e animações performáticas.',
      iconKey: 'palette',
    },
    {
      id: 'tool-js',
      name: 'JavaScript',
      category: 'development',
      familiarity: 'Prática ativa',
      note: 'Interatividade de interface, consumo de APIs REST e comportamento dinâmico no navegador.',
      iconKey: 'braces',
    },
    {
      id: 'tool-ts',
      name: 'TypeScript',
      category: 'development',
      familiarity: 'Prática ativa',
      note: 'Tipagem de modelos de dados, contratos de componentes e previsibilidade no front-end.',
      iconKey: 'filecode',
    },
    {
      id: 'tool-react',
      name: 'React',
      category: 'development',
      familiarity: 'Prática ativa',
      note: 'Arquitetura baseada em componentes reutilizáveis, estado declarativo e SPAs responsivas.',
      iconKey: 'atom',
    },
    {
      id: 'tool-responsive',
      name: 'Desenvolvimento Responsivo',
      category: 'development',
      familiarity: 'Uso contínuo',
      note: 'Experiências pensadas nativamente para mobile, tablet, desktop e monitores ultrawide.',
      iconKey: 'smartphone',
    },

    // AI & CREATIVE TOOLS
    {
      id: 'tool-lovable',
      name: 'Lovable',
      category: 'ai-creative',
      familiarity: 'Uso contínuo',
      note: 'Prototipação funcional acelerada e publicação de conceitos interativos web.',
      iconKey: 'sparkles',
    },
    {
      id: 'tool-ai-dev',
      name: 'IA Aplicada ao Desenvolvimento',
      category: 'ai-creative',
      familiarity: 'Prática ativa',
      note: 'Fluxos assistidos por inteligência artificial para exploração técnica, refatoração e velocidade.',
      iconKey: 'cpu',
    },
    {
      id: 'tool-experimentation',
      name: 'Experimentação & Motion',
      category: 'ai-creative',
      familiarity: 'Em aprofundamento',
      note: 'Exploração de animações orientadas a scroll, microinterações e storytelling digital.',
      iconKey: 'activity',
    },

    // ENGINEERING & WORKFLOW
    {
      id: 'tool-github',
      name: 'GitHub',
      category: 'engineering-workflow',
      familiarity: 'Uso contínuo',
      note: 'Hospedagem de repositórios, organização de projetos e documentação técnica.',
      iconKey: 'github',
    },
    {
      id: 'tool-git',
      name: 'Git',
      category: 'engineering-workflow',
      familiarity: 'Prática ativa',
      note: 'Controle de versão, histórico limpo e colaboração em branches.',
      iconKey: 'gitbranch',
    },
    {
      id: 'tool-agile',
      name: 'Metodologias Ágeis',
      category: 'engineering-workflow',
      familiarity: 'Em aprofundamento',
      note: 'Organização iterativa de entregas, priorização orientada a valor e visão de produto.',
      iconKey: 'workflow',
    },
    {
      id: 'tool-requirements',
      name: 'Engenharia de Requisitos',
      category: 'engineering-workflow',
      familiarity: 'Em aprofundamento',
      note: 'Levantamento de necessidades, estruturação de escopo e alinhamento entre negócio e código.',
      iconKey: 'clipboard',
    },
    {
      id: 'tool-testing',
      name: 'Qualidade & Testes de Software',
      category: 'engineering-workflow',
      familiarity: 'Em aprofundamento',
      note: 'Fundamentos de verificação, validação de fluxos críticos e confiabilidade de software.',
      iconKey: 'shield',
    },
  ],

  projects: [
    {
      id: 'proj-travel',
      slug: 'digital-travel-experience',
      title: 'Digital Travel Experience',
      subtitle: 'Plataforma web de planejamento de viagens e roteiros seguros',
      shortDescription:
        'Estudo de produto para busca de passagens, comparação transparente de preços, planejamento de rotas e construção de roteiros com foco em segurança.',
      categories: ['Product Design', 'UI UX'],
      status: 'Conceito',
      source: 'curated',
      featured: true,
      technologies: ['Product Design', 'UX Architecture', 'Figma', 'Prototipação'],
      accentTint: '#C6FF00',
      artworkVariant: 'travel',
      caseStudy: {
        context:
          'Planejar uma viagem envolve cruzar informações dispersas entre buscadores de passagens, mapas, avaliações e alertas locais de segurança.',
        problemOrOpportunity:
          'Usuários frequentemente alternam entre múltiplas plataformas desconectadas para comparar tarifas e organizar deslocamentos, gerando fricção e insegurança na tomada de decisão.',
        objective:
          'Conceber uma experiência web unificada que organize a jornada da busca inicial de passagens até o roteiro diário com clareza visual e confiança.',
        creativeProcess:
          'Mapeamento da jornada completa do viajante, definição de arquitetura de informação modular e exploração de wireframes centrados em comparação rápida e leitura limpa.',
        uxStrategy:
          'Redução de carga cognitiva por meio de filtros progressivos, comparação lado a lado de rotas e indicadores contextuais de segurança integrados ao planejamento.',
        artDirection:
          'Estética editorial limpa com hierarquia tipográfica precisa, foco em dados legíveis e contraste elevado para leitura rápida de horários, preços e trechos.',
        solution:
          'Proposta de interface web estruturada em módulos complementares: buscador comparativo de passagens, construtor visual de rotas e linha do tempo interativa do roteiro.',
      },
    },
    {
      id: 'proj-japanese-delivery',
      slug: 'japanese-delivery-experience',
      title: 'Japanese Delivery Experience',
      subtitle: 'Experiência digital autoral para gastronomia japonesa',
      shortDescription:
        'Projeto conceitual de delivery japonês priorizando sofisticação visual, navegação intuitiva de cardápio e um fluxo de compra sem ruído.',
      categories: ['UI UX', 'Product Design'],
      status: 'Conceito',
      source: 'curated',
      featured: true,
      technologies: ['UI/UX Design', 'Design System', 'Art Direction', 'E-commerce UX'],
      accentTint: '#E5483F',
      artworkVariant: 'japanese-delivery',
      caseStudy: {
        context:
          'Serviços de delivery frequentemente adotam layouts padronizados que diluem a identidade gastronômica de restaurantes autorais.',
        problemOrOpportunity:
          'Traduzir a precisão estética e o cuidado artesanal da culinária japonesa para o meio digital sem comprometer a agilidade da escolha e do checkout.',
        objective:
          'Criar uma experiência de pedido memorável, sofisticada e intuitiva, elevando a percepção de valor do cardápio digital.',
        creativeProcess:
          'Estudo de referências editoriais japonesas, organização de categorias de pratos e prototipação de interações sutis para personalização de pedidos.',
        uxStrategy:
          'Hierarquia clara entre combos, peças individuais e acompanhamentos, com carrinho acessível sem interromper a exploração do cardápio.',
        artDirection:
          'Espaço negativo generoso, paleta escura minimalista com acentos sutis inspirados em laca e tipografia refinada que valoriza cada prato.',
        solution:
          'Conceito de interface digital com navegação fluida por categorias, visualização detalhada de itens e jornada de checkout enxuta.',
      },
    },
    {
      id: 'proj-digital-banking',
      slug: 'premium-digital-banking',
      title: 'Premium Digital Banking',
      subtitle: 'Storytelling digital e direção de arte para fintech',
      shortDescription:
        'Conceito de landing page para banco digital explorando direção de arte premium, profundidade, parallax controlado e narrativa progressiva.',
      categories: ['UI UX', 'Development', 'Experiments'],
      status: 'Conceito',
      source: 'curated',
      featured: true,
      technologies: ['Art Direction', 'Motion Design', 'React', 'GSAP'],
      accentTint: '#C6FF00',
      artworkVariant: 'digital-banking',
      caseStudy: {
        context:
          'Produtos financeiros digitais disputam atenção em um mercado saturado de promessas semelhantes e interfaces genéricas.',
        problemOrOpportunity:
          'Comunicar solidez, tecnologia e exclusividade já nos primeiros segundos de navegação através de ritmo visual e narrativa clara.',
        objective:
          'Desenvolver um conceito de landing page com presença cinematográfica, movimento intencional e comunicação objetiva dos diferenciais do produto.',
        creativeProcess:
          'Definição de ritmo de storytelling por seção, estudo de luz e profundidade em superfícies escuras e coreografia de transições vinculadas ao scroll.',
        uxStrategy:
          'Equilíbrio entre impacto visual e escaneabilidade, conduzindo o olhar do usuário da proposta de valor aos benefícios práticos sem distrações.',
        artDirection:
          'Superfícies grafite e metalizadas sutis, tipografia geométrica monumental, grid assimétrico e parallax calibrado com foco em performance.',
        solution:
          'Conceito de página institucional interativa que combina narrativa sequencial, visualização geométrica do produto e chamadas claras para ação.',
      },
    },
    {
      id: 'proj-dragons-gym',
      slug: 'dragons-gym',
      title: 'Dragons Gym',
      subtitle: 'Identidade visual forte e landing page orientada à conversão',
      shortDescription:
        'Landing page conceitual para academia construída sobre contraste preto e vermelho, tipografia expressiva e arquitetura focada em ação.',
      categories: ['UI UX', 'Development'],
      status: 'Em desenvolvimento',
      source: 'curated',
      featured: true,
      technologies: ['Landing Page', 'Art Direction', 'Front-end', 'Conversion UX'],
      accentTint: '#FF2E2E',
      artworkVariant: 'dragons-gym',
      caseStudy: {
        context:
          'Academias independentes precisam diferenciar sua marca localmente e transmitir energia real em seus pontos de contato digitais.',
        problemOrOpportunity:
          'Evitar templates fitness saturados e estruturar uma página que comunique intensidade, estrutura e facilite o primeiro contato de novos alunos.',
        objective:
          'Projetar uma landing page de alto impacto visual com navegação direta para planos, modalidades e agendamento de visita.',
        creativeProcess:
          'Exploração tipográfica de alto contraste, definição de sistema de cores preto e vermelho e organização modular das seções de prova de estrutura e oferta.',
        uxStrategy:
          'Fluxo de leitura direto, CTAs bem distribuídos ao longo da página e adaptação cuidadosa para acesso mobile, onde ocorre grande parte das buscas locais.',
        artDirection:
          'Composição bold em preto profundo, vermelho vibrante usado como gatilho visual, linhas diagonais contidas e tipografia de forte presença.',
        solution:
          'Estrutura completa de landing page em desenvolvimento, combinando identidade marcante e experiência objetiva para captação de alunos.',
      },
    },
    {
      id: 'proj-xiaomi-linx',
      slug: 'xiaomi-linx-digital-experience',
      title: 'Xiaomi / Linx Digital Experience',
      subtitle: 'Apresentação de produtos e estruturação de landing page',
      shortDescription:
        'Projeto de experiência digital voltado à organização de catálogo, apresentação clara de especificações de produtos e estruturação de landing page.',
      categories: ['Product Design', 'UI UX'],
      status: 'Conceito',
      source: 'curated',
      featured: false,
      technologies: ['UI Design', 'Information Architecture', 'Product Presentation'],
      accentTint: '#FF6900',
      artworkVariant: 'xiaomi-linx',
      caseStudy: {
        context:
          'Produtos de tecnologia carregam grande densidade de atributos técnicos que precisam ser traduzidos em benefícios compreensíveis.',
        problemOrOpportunity:
          'Organizar especificações e destaques comerciais em uma estrutura de landing page que mantenha clareza visual e ritmo de leitura.',
        objective:
          'Estruturar uma apresentação digital de produtos capaz de destacar diferenciais funcionais sem poluição visual.',
        creativeProcess:
          'Curadoria de hierarquia de informações, definição de blocos de destaque de hardware e organização de comparações objetivas.',
        uxStrategy:
          'Progressão lógica entre visão geral, atributos-chave e detalhamento técnico, favorecendo leitura escaneável em desktop e mobile.',
        artDirection:
          'Linguagem limpa e tecnológica com forte disciplina de grid, contraste nítido e ênfase no produto como protagonista.',
        solution:
          'Estruturação conceitual de landing page modular adaptável a diferentes linhas de dispositivos e campanhas de produto.',
      },
    },
    {
      id: 'proj-urban-pouso-alegre',
      slug: 'urban-development-pouso-alegre',
      title: 'Urban Development — Pouso Alegre',
      subtitle: 'Estudo conceitual espacial para loteamento residencial',
      shortDescription:
        'Estudo conceitual de loteamento residencial com 23 terrenos e área de lazer, explorando representação espacial e visualização arquitetônica.',
      categories: ['Experiments', 'Product Design'],
      status: 'Conceito',
      source: 'curated',
      featured: false,
      technologies: ['Spatial Visualization', 'Architectural Study', 'Information Design'],
      accentTint: '#C6FF00',
      artworkVariant: 'urban-development',
      caseStudy: {
        context:
          'Empreendimentos residenciais demandam clareza espacial para que interessados compreendam implantação, circulação e áreas comuns.',
        problemOrOpportunity:
          'Transformar plantas técnicas e divisão de lotes em uma visualização legível, contextualizada e esteticamente envolvente.',
        objective:
          'Explorar formas claras de representação espacial para um conjunto residencial de 23 terrenos integrado à área de lazer.',
        creativeProcess:
          'Estudo de proporções do terreno, setorização dos 23 lotes, articulação da área de lazer e ensaios de visualização arquitetônica.',
        uxStrategy:
          'Leitura imediata da organização espacial, destacando acessos, distribuição de terrenos e áreas de convivência.',
        artDirection:
          'Rigidez geométrica inspirada em desenho técnico e cartografia contemporânea, unindo precisão gráfica e clareza editorial.',
        solution:
          'Estudo conceitual de visualização espacial e apresentação estruturada da implantação dos 23 lotes e zona de lazer.',
      },
    },
  ],
};
