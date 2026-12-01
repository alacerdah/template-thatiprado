// Conteúdo editável do template. Troque os textos entre [colchetes] e as
// listas abaixo pelo conteúdo real de cada cliente que usar este template.

export const creator = {
  firstName: 'Tathi',
  lastName: 'Prado',
  tagline: 'UGC PORTFOLIO',
  headline: 'Conteúdo autêntico que faz a sua marca parecer gente.',
  subheadline:
    'UGC de beleza, moda e lifestyle pensado pra feed, ads e stories — com a sua marca sempre no centro da história.',
  bio: 'Sou criadora de conteúdo UGC apaixonada pelo universo digital, com um olhar atento a como as marcas se conectam de verdade com as pessoas. Gosto de criar conteúdos com identidade — naturais, criativos e verdadeiros — que não só mostram o produto, mas despertam identificação. Meu foco é beleza, moda e lifestyle.',
  email: 'tati.prado@icloud.com',
}

export const creatorFullName = [creator.firstName, creator.lastName].filter(Boolean).join(' ')

export const socials = {
  instagram: 'https://instagram.com/tathipradoo',
  tiktok: 'https://tiktok.com/@tathipradoo',
}

export const nav = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#videos', label: 'Vídeos' },
  { href: '#fotos', label: 'Fotos' },
  { href: '#trabalho', label: 'Como eu trabalho' },
  { href: '#marcas', label: 'Marcas' },
  { href: '#cases', label: 'Cases' },
]

export const whyList = [
  'Conteúdo com identidade, não só produto na tela',
  'Comunicação natural, criativa e verdadeira',
  'Olhar atento a como marcas realmente se conectam com as pessoas',
  'Entrega em até 7 dias após receber o produto',
]

export const niches = ['Beleza & Skincare', 'Moda', 'Lifestyle & Autocuidado', 'Maternidade']

export const videos = [
  { client: 'Nome do Cliente', tag: 'Paid social' },
  { client: 'Nome do Cliente', tag: 'Orgânico' },
  { client: 'Nome do Cliente', tag: 'Review' },
  { client: 'Nome do Cliente', tag: 'Unboxing' },
  { client: 'Nome do Cliente', tag: 'Tutorial' },
]

export const steps = [
  { title: 'Briefing', text: 'Entendo as necessidades e o estilo da marca pra criar um conteúdo com personalidade.' },
  { title: 'Roteiro', text: 'Construo o roteiro com base nesse briefing e envio pra sua pré-aprovação.' },
  { title: 'Gravação', text: 'Gravo e edito com estética clean e comunicação natural.' },
  { title: 'Entrega', text: 'Te entrego em até 7 dias após receber o produto, dentro do prazo combinado.' },
]

export const brandLogos = [
  '/images/brands/dove.jpg',
  '/images/brands/omo.jpg',
  '/images/brands/seda.avif',
  '/images/brands/cif.jpg',
  '/images/brands/creamy.jpg',
  '/images/brands/hidracce.jpg',
  '/images/brands/perfit.png',
  '/images/brands/Uzzelui.png',
  '/images/brands/garnier.jpg',
  '/images/brands/acqua48.jpg',
  '/images/brands/alonefit.png',
  '/images/brands/bigboom.webp',
  '/images/brands/brizza-eyewear.jpg',
  '/images/brands/ftw.webp',
  '/images/brands/kaisan.png',
  '/images/brands/myslimdream.jpg',
  '/images/brands/nobreakcoffe.jpg',
  '/images/brands/plenea.jpg',
  '/images/brands/puzi.jpg',
  '/images/brands/saintgermain.jpg',
  '/images/brands/snowpijamas.png',
  '/images/brands/wisecat.png',
  '/images/brands/you-k.webp',
]

export const stats = [
  { value: '+20', label: 'marcas atendidas' },
  { value: '[20M+]', label: 'visualizações geradas' },
  { value: '[3+ anos]', label: 'de experiência' },
]

export const cases = [
  {
    brand: '[MARCA DE BELEZA]',
    challenge: 'Precisava de conteúdo autêntico pra lançar uma linha nova de produtos.',
    metric: '[+180%]',
    metricLabel: 'de engajamento',
    quote: '"O resultado apareceu já na primeira semana de campanha."',
  },
  {
    brand: '[MARCA DE MODA]',
    challenge: 'Queria baixar o custo por aquisição nos anúncios pagos.',
    metric: '[-42%]',
    metricLabel: 'de custo por venda',
    quote: '"Os vídeos converteram muito melhor do que os ensaios tradicionais."',
  },
  {
    brand: '[MARCA DE CASA]',
    challenge: 'Precisava de prova social pra ganhar confiança de clientes novos.',
    metric: '[50K+]',
    metricLabel: 'vendas atribuídas',
    quote: '"Finalmente um conteúdo que parece real e ainda vende."',
  },
]
