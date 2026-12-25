export interface Product {
  id: string
  name: string
  subtitle: string
  shortDescription: string
  fullDescription: string
  materials: string[]
  dimensions: string
  care: string
  image: string
  badge?: string
  accentColor: string
}

export interface Testimonial {
  id: string
  name: string
  relation: string
  location: string
  quote: string
  avatar: string
  initials: string
}

export interface AtelierStep {
  number: string
  title: string
  description: string
  detail: string
  icon: 'scissors' | 'needle' | 'heart'
}

export const PRODUCTS: Product[] = [
  {
    id: 'dona-rosa',
    name: 'Dona Rosa',
    subtitle: 'Vestidinho floral e trancinhas terracota',
    shortDescription: 'Tecido de algodão cru, vestido com laço e bordados delicados feitos à mão.',
    fullDescription:
      'Dona Rosa é a personificação do carinho maternal. Confeccionada em tricoline 100% algodão pré-lavado, ela traz um charmoso vestido rodado com estampa floral vintage, gola em renda de algodão e sapatos bordados. Cada mecha de seus cabelos é fixada artesanalmente com fio de lã macia e antialérgica.',
    materials: [
      'Corpo em algodão cru 100% hipoalergênico',
      'Enchimento siliconado reciclado de toque extra macio',
      'Roupinhas removíveis em linho e tricoline premium',
      'Cabelos em lã macia texturizada',
      'Rosto bordado à mão livre com fios de algodão mercerizado',
    ],
    dimensions: 'Aproximadamente 42 cm de altura • 280g',
    care: 'Higienização suave com pano úmido e sabão neutro. Não lavar na máquina. Secar à sombra sobre superfície plana.',
    image: 'https://img.usecurling.com/p/800/800?q=rag+doll&color=orange',
    badge: 'Mais querida',
    accentColor: '#D97B61',
  },
  {
    id: 'seu-miguel',
    name: 'Seu Miguel',
    subtitle: 'Macacãozinho de linho e boina artesanal',
    shortDescription: 'Jardineira em tom terra, camisa xadrez em algodão suave e bolsinho frontal.',
    fullDescription:
      'Seu Miguel é inspirado na poesia da vida no campo e na infância livre. Veste um macacão artesanal de linho rústico com botões de madeira natural reaproveitada e uma boina charmosa. Suas bochechas rosadas recebem pigmento atóxico à base de cera de abelha.',
    materials: [
      'Tecido do corpo em algodão orgânico certificado',
      'Macacão em linho natural puro com botões de coco',
      'Cabelos curtos em lã penteada cor castanho',
      'Enchimento siliconado fofo e lavável',
    ],
    dimensions: 'Aproximadamente 40 cm de altura • 270g',
    care: 'Lavar à mão em água fria com sabão de coco. Secagem à sombra. As roupinhas podem ser passadas em temperatura branda.',
    image: 'https://img.usecurling.com/p/800/800?q=teddy+bear+handmade&color=gray',
    badge: 'Clássico',
    accentColor: '#8A7368',
  },
  {
    id: 'bebe-flor',
    name: 'Bebê Flor',
    subtitle: 'Primeira amiguinha de ninar em plush suave',
    shortDescription:
      'Manta em plush de algodão, touquinha com orelhinhas e toque extra aconchegante.',
    fullDescription:
      'Projetada especialmente para os primeiros meses de vida, a Bebê Flor não possui peças pequenas ou botões soltos. Todo o rostinho e os detalhes são bordados à mão com fios macios. Seu corpinho é maleável e feito para acalentar o soninho e os primeiros abraços.',
    materials: [
      'Plush de algodão 100% orgânico respirável',
      'Zero botões ou peças duras (total segurança infantil)',
      'Enchimento ultra macio antiácaro',
      'Fita de cetim acetinado suave ao tato',
    ],
    dimensions: 'Aproximadamente 32 cm de altura • 190g',
    care: 'Pode ser higienizada em saquinho protetor para roupas delicadas em ciclo super suave, com sabão infantil.',
    image: 'https://img.usecurling.com/p/800/800?q=baby+toy+handmade&color=pink',
    badge: 'Ideal para bebês',
    accentColor: '#F2C4B8',
  },
  {
    id: 'menina-clara',
    name: 'Menina Clara',
    subtitle: 'Vestido verde-sálvia e tiara bordada',
    shortDescription:
      'Camadas de gaze de algodão verde-sálvia, mangas bufantes e sapatilhas de feltro.',
    fullDescription:
      'Clara traz a serenidade da natureza. Seu vestidinho em gaze de algodão cor verde-sálvia tem movimento fluido e leveza. Nos cabelos dourados de lã natural repousa uma tiara delicada com mini florezinhas bordadas à mão por nossa artesã.',
    materials: [
      'Algodão tricoline premium e gaze pura de algodão',
      'Detalhes em renda de bilro tradicional',
      'Sapatilhas costuradas em feltro de lã pura',
      'Bordados exclusivos de flores do campo',
    ],
    dimensions: 'Aproximadamente 44 cm de altura • 295g',
    care: 'Limpeza pontual com pano macio e sabão líquido neutro. Deixar secar em local arejado à sombra.',
    image: 'https://img.usecurling.com/p/800/800?q=cloth+doll+dress&color=green',
    badge: 'Edição limitada',
    accentColor: '#A8C3A0',
  },
  {
    id: 'pequeno-theo',
    name: 'Pequeno Theo',
    subtitle: 'Jardineira mostarda e cachecol de tricô',
    shortDescription:
      'Estilo acolhedor de outono com jardineira mostarda e cachecol feito em tricô manual.',
    fullDescription:
      'Theo nasceu para viver grandes aventuras e contar historinhas antes de dormir. Acompanha um pequeno cachecol de tricô feito em duas agulhas com lã hipoalergênica e botões decorativos costurados com reforço duplo.',
    materials: [
      'Corpo em algodão sarjado suave',
      'Cachecol artesanal em tricô manual com fio antialérgico',
      'Roupa em tricoline mostarda terrosa',
      'Enchimento macio de fibra de alta memória',
    ],
    dimensions: 'Aproximadamente 41 cm de altura • 275g',
    care: 'Lavar à mão sem torcer. Retire o cachecol antes de limpar a boneca para preservar a trama do tricô.',
    image: 'https://img.usecurling.com/p/800/800?q=knitted+toy+doll&color=yellow',
    badge: 'Aventuras',
    accentColor: '#D97B61',
  },
  {
    id: 'aninha-estrelada',
    name: 'Aninha Estrelada',
    subtitle: 'Vestido azul crepúsculo e bordado de constelações',
    shortDescription:
      'Vestido em tom azul noite suave com pequenas estrelas e lua bordadas em ponto cheio.',
    fullDescription:
      'Aninha foi criada para ser a guardiã dos bons sonhos. No barrado de seu vestido azul-petróleo, constelações e luas são pacientemente bordadas à mão com fio dourado mate. Uma peça de presença poética para decorar o quarto e abraçar a imaginação.',
    materials: [
      'Tricoline acetinada de toque sedoso e algodão cru',
      'Fios especiais de bordado em tonalidades terrosas e douradas',
      'Cabelos em tranças duplas com laçarote de veludo',
      'Estrutura segura, macia e totalmente flexível',
    ],
    dimensions: 'Aproximadamente 43 cm de altura • 300g',
    care: 'Limpeza a seco ou pano levemente umedecido. Guardar em local seco protegida de luz solar direta contínua.',
    image: 'https://img.usecurling.com/p/800/800?q=vintage+doll&color=blue',
    badge: 'Peça especial',
    accentColor: '#6B4F43',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'mariana-costa',
    name: 'Mariana Costa',
    relation: 'Mãe do Theo (2 anos)',
    location: 'Belo Horizonte, MG',
    quote:
      'A Dona Rosa chegou embrulhada como um presente de afeto puro, com cheirinho suave de alfazema e um bilhete escrito à mão. O Theo não larga mais a bonequinha nem para dormir. Dá para sentir cada pontinho de carinho colocado nela.',
    avatar: 'https://img.usecurling.com/ppl/medium?gender=female&seed=14',
    initials: 'MC',
  },
  {
    id: 'claudia-mendes',
    name: 'Cláudia Mendes',
    relation: 'Avó da pequena Cecília',
    location: 'Curitiba, PR',
    quote:
      'Eu estava cansada de brinquedos de plástico descartáveis que não despertam sentimentos. Encomendei a Bebê Flor para o nascimento da minha neta e chorei ao abrir a caixa. É um resgate da nossa infância, feito com materiais naturais e respeito ao tempo.',
    avatar: 'https://img.usecurling.com/ppl/medium?gender=female&seed=27',
    initials: 'CM',
  },
  {
    id: 'beatriz-leal',
    name: 'Beatriz Leal',
    relation: 'Mãe da Laura e do Bento',
    location: 'São Paulo, SP',
    quote:
      'O acabamento da Zanjinha é simplesmente impecável. As costuras são firmes, o algodão é delicioso de tocar e o rostinho bordado transmite uma paz linda. Já virou tradição dar de presente nas datas mais especiais da família.',
    avatar: 'https://img.usecurling.com/ppl/medium?gender=female&seed=42',
    initials: 'BL',
  },
  {
    id: 'rodrigo-albuquerque',
    name: 'Rodrigo Albuquerque',
    relation: 'Pai da Sofia (4 anos)',
    location: 'Rio de Janeiro, RJ',
    quote:
      'A encomenda pelo WhatsApp foi uma experiência humana e atenciosa. Personalizamos as cores da roupinha para combinar com as cores preferidas da Sofia. Quando o pacote chegou, parecia que tínhamos recebido uma amiga nova em casa.',
    avatar: 'https://img.usecurling.com/ppl/medium?gender=male&seed=58',
    initials: 'RA',
  },
  {
    id: 'luciana-freitas',
    name: 'Luciana Freitas',
    relation: 'Educadora e tia da Nina',
    location: 'Florianópolis, SC',
    quote:
      'Como educadora infantil, valorizo profundamente brinquedos abertos que estimulam a imaginação afetiva. As Zanjinhas não têm expressões forçadas; elas acolhem qualquer sentimento que a criança queira projetar. Um trabalho de alma.',
    avatar: 'https://img.usecurling.com/ppl/medium?gender=female&seed=73',
    initials: 'LF',
  },
]

export const ATELIER_STEPS: AtelierStep[] = [
  {
    number: '01',
    title: 'Seleção do tecido',
    description: 'Algodão natural escolhido pelo tato e pela cor.',
    detail:
      'Priorizamos tecidos 100% naturais como tricoline, linho puro e gaze de algodão. Cada metro é inspecionado, pré-lavado e higienizado para garantir toque macio e segurança total para as crianças.',
    icon: 'scissors',
  },
  {
    number: '02',
    title: 'Corte e costura à mão',
    description: 'Cada ponto feito devagar, um a um com carinho.',
    detail:
      'Molde por molde cortado na tesoura artesanal e costurado no ritmo do afeto. As costuras internas são duplas e reforçadas para que a boneca resista a anos de abraços e brincadeiras.',
    icon: 'needle',
  },
  {
    number: '03',
    title: 'Recheio e finalização',
    description: 'Enchimento macio, bordado do rosto e etiqueta com nome.',
    detail:
      'O enchimento é dosado manualmente para manter o equilíbrio exato entre sustentação e maciez. Por fim, bordamos à mão livre os olhinhos, o sorriso sereno e costuramos a etiqueta numerada.',
    icon: 'heart',
  },
]
