import bonecasRosasImg from '../assets/zan-trio-rosa-f515e.jpg'
import princesaLilasImg from '../assets/zan-princesa-lilas-0382e.jpg'
import pernudaImg from '../assets/zan-pernuda-0162f.jpg'
import bailarinaImg from '../assets/zan-bailarina-e71e2.jpg'
import princesaVermelhaImg from '../assets/zan-princesa-vermelha-b69ad.jpg'
import puxaSacoImg from '../assets/boneca-de-pano-com-colher-564fe.png'

export const WHATSAPP_URL_BASE = 'https://wa.me/556436234442'

export const buildWhatsappLink = (message: string) =>
  `${WHATSAPP_URL_BASE}?text=${encodeURIComponent(message)}`

export const WHATSAPP_DEFAULT_MESSAGE =
  'Olá! Vim pelo site da Zanjinha e gostaria de conversar sobre as bonecas de pano.'

export const WHATSAPP_DISPLAY = '+55 6436234442'

export const EMAIL = 'zanjinhacriacoes@gmail.com'

export const INSTAGRAM_HANDLE = '@bonecasdepanozanjinha'
export const INSTAGRAM_URL = 'https://instagram.com/bonecasdepanozanjinha'

export const FACEBOOK_NAME = 'Bonecas de Pano Zanjinha'
export const FACEBOOK_URL = 'https://facebook.com/bonecasdepanozanjinha'

export interface Product {
  id: string
  name: string
  subtitle: string
  shortDescription: string
  /** Descrição em um ou mais parágrafos (array = um parágrafo por item) */
  fullDescription: string | string[]
  materials: string[]
  dimensions: string
  care: string
  /** Linha(s) extra exibida(s) logo abaixo dos cuidados (opcional; array = uma linha por item) */
  colorNote?: string | string[]
  /** Bloco "Escolha sua cor" logo abaixo dos cuidados (opcional; só a Pernuda usa) */
  colorChoice?: ColorChoice
  image: string
  accentColor: string
}

export interface ColorSwatch {
  name: string
  hex: string
}

export interface ColorChoice {
  title: string
  options: string
  swatches?: ColorSwatch[]
  note: string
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
  icon: 'scissors' | 'needle' | 'heart'
}

/** Materiais compartilhados pela Boneca Elisa e pelo Kit Bonecas Elisa */
const ELISA_MATERIALS: string[] = [
  'Vestido em tricoline 100% algodão, com estampa em tom lilás',
  'Renda bordada aplicada na barra do vestido',
  'Corpo delicado confeccionado em malha',
  'Cabelos longos em lã clara, presos delicadamente na parte central',
  'Enchimento em fibra siliconada',
  'Rostinho pintado à mão',
  'Sapatinhos em feltro',
]

/** Materiais do Kit Bonecas Elisa (sem menção à cor do vestido) */
const KIT_MATERIALS: string[] = ['Vestido em tricoline 100% algodão', ...ELISA_MATERIALS.slice(1)]

const ELISA_COLOR_SWATCHES: ColorSwatch[] = [
  { name: 'Lilás', hex: '#B58BB6' },
  { name: 'Rosa', hex: '#D97A8D' },
  { name: 'Vermelho', hex: '#B5443F' },
  { name: 'Laranja', hex: '#E08A4B' },
  { name: 'Azul', hex: '#7A9CC6' },
]

export const PRODUCTS: Product[] = [
  {
    id: 'bonecas-rosas',
    name: 'Kit Bonecas Elisa',
    subtitle: 'Três tamanhos, três encantos, uma coleção cheia de carinho.',
    shortDescription:
      'A boneca de pano tradicional perfeita para decorar e para quem quer presentear.',
    fullDescription: [
      'O Kit Bonecas Elisa reúne três bonecas artesanais em tamanhos diferentes, com cabelos de lã e vestidinhos delicados, formando uma composição harmoniosa e cheia de personalidade.',
      'A combinação em rosa antigo é a preferida, mas você pode escolher outras cores para criar um conjunto que combine com seu estilo e sua decoração.',
    ],
    materials: KIT_MATERIALS,
    dimensions: '48 cm, 38 cm e 28 cm.',
    care: 'Limpar delicadamente com pano levemente umedecido e sabão neutro.',
    colorNote: [
      'Não lavar na máquina.',
      'Secar à sombra.',
      'As roupinhas podem ser lavadas separadamente à mão, com delicadeza.',
    ],
    colorChoice: {
      title: 'Escolha sua cor',
      options: 'Lilás, rosa antigo, rosa, vermelho, laranja ou azul.',
      swatches: [
        { name: 'Lilás', hex: '#B58BB6' },
        { name: 'Rosa antigo', hex: '#C9A0A8' },
        { name: 'Rosa', hex: '#D97A8D' },
        { name: 'Vermelho', hex: '#B5443F' },
        { name: 'Laranja', hex: '#E08A4B' },
        { name: 'Azul', hex: '#7A9CC6' },
      ],
      note: 'A tonalidade dos tecidos será escolhida com carinho, seguindo a cor de sua preferência para tornar seu Kit Bonecas Elisa ainda mais especial.',
    },
    image: bonecasRosasImg,
    accentColor: '#D97A8D',
  },
  {
    id: 'princesa-lilas',
    name: 'Boneca Elisa',
    subtitle: 'Delicadeza nos detalhes, charme em cada pedacinho.',
    shortDescription: 'Delicada boneca de pano com vestido estampado e renda bordada.',
    fullDescription: [
      'A Boneca Elisa encanta pelo vestido estampado em tom lilás suave, com delicada renda bordada na barra. Seus cabelos longos e claros completam o visual romântico, tornando-a uma peça especial para presentear, decorar e guardar com carinho.',
      'Uma criação artesanal que transforma pequenos detalhes em grandes encantos.',
    ],
    materials: ELISA_MATERIALS,
    dimensions: 'Aproximadamente 49 cm de altura.',
    care: 'Fazer a limpeza do corpo com pano úmido.',
    colorNote: [
      'Evitar mergulhar a boneca na água.',
      'O vestido pode ser retirado e lavado separadamente à mão, com delicadeza.',
    ],
    colorChoice: {
      title: 'Escolha sua cor',
      options: 'Lilás, rosa, vermelho, laranja ou azul.',
      swatches: ELISA_COLOR_SWATCHES,
      note: 'A tonalidade dos tecidos será escolhida com carinho, respeitando a cor de sua preferência e mantendo a delicadeza que torna cada Boneca Elisa especial.',
    },
    image: princesaLilasImg,
    accentColor: '#B58BB6',
  },
  {
    id: 'boneca-pernuda',
    name: 'Boneca Pernuda',
    subtitle: 'Pernas compridas, encanto de sobra e abraços cheios de carinho.',
    shortDescription: 'De pernas compridas e corpo macio, perfeita para decorar e abraçar.',
    fullDescription: [
      'A Boneca Pernuda encanta pelo corpo alongado e pelas pernas compridas, características que dão personalidade a esse modelo. Ideal para decorar prateleiras, camas e ambientes infantis, também é uma companheira especial para as brincadeiras e os momentos de carinho.',
      'Uma boneca cheia de charme, feita para decorar, brincar e abraçar!',
    ],
    materials: [
      'Corpo alongado em algodão cru',
      'Calcinha e sapatinhos costurados à peça',
      'Cabelos em lã ou detalhes com laços de tecido',
      'Enchimento em fibra siliconada',
      'Costuras reforçadas para maior resistência',
    ],
    dimensions: 'Aproximadamente 78 cm de altura, incluindo as pernas alongadas.',
    care: 'Não lavar na máquina.',
    colorNote: [
      'Limpar delicadamente com pano úmido e sabão neutro.',
      'Não torcer as pernas durante a secagem.',
    ],
    colorChoice: {
      title: 'Escolha sua cor',
      options: 'Lilás, rosa, vermelho, laranja ou azul.',
      swatches: [
        { name: 'Lilás', hex: '#B58BB6' },
        { name: 'Rosa', hex: '#D97A8D' },
        { name: 'Vermelho', hex: '#B5443F' },
        { name: 'Laranja', hex: '#E08A4B' },
        { name: 'Azul', hex: '#7A9CC6' },
      ],
      note: 'A tonalidade dos tecidos será escolhida com carinho, seguindo a cor de sua preferência para tornar sua Boneca Pernuda ainda mais especial.',
    },
    image: pernudaImg,
    accentColor: '#C98D74',
  },
  {
    id: 'princesa-vermelha',
    name: 'Princesa Fofuxa',
    subtitle: 'Vestido vermelho de festa',
    shortDescription: 'Elegante princesa com vestido vermelho, renda e detalhes em dourado.',
    fullDescription:
      'A Princesa Fofuxa é feita para ocasiões especiais: vestido em tom vermelho profundo com barra de renda e cintinho dourado. Uma peça de destaque para colecionadores, decoração e para quem quer presentear com sofisticação, levando a Fofuxa para uma data que merece brilho.',
    materials: [
      'Vestido em cetim vermelho com renda guipir',
      'Cinto em fita de gorgurão ou cetim dourada',
      'Corpo em malha',
      'Enchimento em fibra siliconada',
      'Rosto pintado à mão',
    ],
    dimensions: 'Aprox. 47 cm de altura',
    care: 'Limpeza a seco ou com pano levemente umedecido. Guardar protegida da luz solar direta. No cabelo, evite escova ou pente agressivo; desembarace com os dedos.',
    colorNote: 'Escolha a cor: vermelha, rosa ou lilás.',
    image: princesaVermelhaImg,
    accentColor: '#C05F73',
  },
  {
    id: 'bailarina',
    name: 'Bailarina',
    subtitle: 'Tutu de tule e sapatilha de ponta',
    shortDescription: 'Graciosa bailarina com tutu de tule, sapatilhas e cabelo no coque.',
    fullDescription:
      'A Bailarina usa um tutu de tule em tons neutros, sapatilhas pintadas à mão e o cabelo preso ou curtos. Delicada e graciosa, encanta crianças e adultos que amam a dança.',
    materials: [
      'Tutu em tule de camadas suaves',
      'Sapatilhas com fitas',
      'Corpo em tricoline',
      'Enchimento em fibra siliconada',
      'Cabelo de lã',
    ],
    dimensions: 'Aprox. 38 cm de altura',
    care: 'Limpeza com pano úmido, sem esfregar o tule. Secar à sombra, deitado, para manter o formato do tutu.',
    colorNote: ['Escolha a cor: vermelha, rosa ou lilás.', 'Cabelo: cor marrom ou tom claro.'],
    image: bailarinaImg,
    accentColor: '#E8A9B8',
  },
  {
    id: 'boneca-puxa-saco',
    name: 'Boneca Puxa-Saco',
    subtitle: 'Artesanal - Funcional - Decorativa',
    shortDescription: 'Boneca com saia em formato de saque — guarda e decora ao mesmo tempo.',
    fullDescription: [
      'A Boneca Puxa-Saco combina o encanto do artesanato com a praticidade do dia a dia. Sua saia funciona como um compartimento para guardar sacolas e saquinhos, ajudando a manter a cozinha organizada e trazendo um toque especial à decoração.',
      'Uma peça funcional, charmosa e confeccionada com carinho em cada detalhe.',
    ],
    materials: [
      'Saia em algodão, oxford ou chitão',
      'Corpo e cabeça único em algodão cru',
      'Cordão interno para abertura e fechamento do compartimento',
      'Abertura abaixo do avental para facilitar a guarda das sacolas e sacos',
      'Corpo com enchimento macio',
      'Rosto com pintura artesanal à mão',
    ],
    dimensions:
      'Aproximadamente 55 cm de altura. Saia com bom espaço interno para armazenar sacolas.',
    care: 'Esvaziar antes da limpeza.',
    colorNote: ['Não lavar na máquina.', 'Lavar à mão, delicadamente, com sabão neutro.'],
    image: puxaSacoImg,
    accentColor: '#5B4036',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'mariana-costa',
    name: 'Mariana Costa',
    relation: 'Mãe da Alice',
    location: 'Jataí, GO',
    quote:
      'A boneca chegou embrulhada com tanto cuidado que parecia um presente de afeto puro. A Alice não larga mais a bonequinha nem para dormir. Dá para sentir em cada ponto o carinho que foi posto ali.',
    avatar: 'https://img.usecurling.com/ppl/medium?gender=female&seed=14',
    initials: 'MC',
  },
  {
    id: 'claudia-mendes',
    name: 'Cláudia Mendes',
    relation: 'Avó da Cecília',
    location: 'Rio Verde, GO',
    quote:
      'Eu estava cansada de brinquedos de plástico que não despertam sentimento nenhum. Encomendei uma Zanjinha para o nascimento da minha neta e me emocionei ao abrir a caixa. É um resgate da nossa infância.',
    avatar: 'https://img.usecurling.com/ppl/medium?gender=female&seed=27',
    initials: 'CM',
  },
  {
    id: 'beatriz-leal',
    name: 'Beatriz Leal',
    relation: 'Mãe da Laura e do Bento',
    location: 'Goiânia, GO',
    quote:
      'O acabamento é impecável: costuras firmes, tecido delicioso de tocar e um rostinho bordado que transmite uma paz só. Já virou tradição presentear a família com uma boneca a cada data especial.',
    avatar: 'https://img.usecurling.com/ppl/medium?gender=female&seed=42',
    initials: 'BL',
  },
  {
    id: 'rodrigo-albuquerque',
    name: 'Rodrigo Albuquerque',
    relation: 'Pai da Sofia',
    location: 'Cuiabá, MT',
    quote:
      'A encomenda pelo WhatsApp foi humanizada e atenciosa do início ao fim. Personalizamos as cores do vestido e quando o pacote chegou parecia que tínhamos recebido uma amiga nova em casa.',
    avatar: 'https://img.usecurling.com/ppl/medium?gender=male&seed=58',
    initials: 'RA',
  },
  {
    id: 'luciana-freitas',
    name: 'Luciana Freitas',
    relation: 'Educadora infantil',
    location: 'Caldas Novas, GO',
    quote:
      'Como educadora, valorizo brinquedos que acolhem a imaginação. As bonecas da Zanjinha não têm expressões prontas: elas recebem qualquer sentimento que a criança queira projetar. Um trabalho de alma.',
    avatar: 'https://img.usecurling.com/ppl/medium?gender=female&seed=73',
    initials: 'LF',
  },
]

export const ATELIER_STEPS: AtelierStep[] = [
  {
    number: '01',
    title: 'Tecidos escolhidos com carinho',
    description: 'Algodões 100%, cetins, malhas e tules selecionados pela beleza, cor e textura.',
    icon: 'scissors',
  },
  {
    number: '02',
    title: 'Corte e costura',
    description: 'Feitas à mão e à máquina, com cuidado em cada costura e acabamento.',
    icon: 'needle',
  },
  {
    number: '03',
    title: 'Recheio e rostinho',
    description:
      'Enchimento macio e finalização cuidadosa do rostinho com pintura delicada ou aplicação de miçangas para dar expressão e personalidade.',
    icon: 'heart',
  },
]

export const FIRST_DOLL_HIGHLIGHTS = [
  'Molde em tamanho real',
  'Passo a passo ilustrado',
  'Costura reta',
  'Ideal para iniciantes',
  'Projeto simples e acessível',
]

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Feito à mão',
    description: 'Cada peça nasce de horas de trabalho artesanal, do corte ao último ponto.',
  },
  {
    title: 'Cada peça é única',
    description: 'Nenhuma criação é igual à outra: cada uma carrega sua própria identidade.',
  },
  {
    title: 'Atenção aos detalhes',
    description: 'Acabamentos cuidadosos, bordados e escolhas de tecido pensados com carinho',
  },
  {
    title: 'Afeto em cada criação',
    description: 'Mais do que produtos, criamos peças que guardam sentimentos e histórias.',
  },
]
