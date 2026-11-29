// Conteúdo editável do template. Troque os textos entre [colchetes] e as
// listas abaixo pelo conteúdo real de cada cliente que usar este template.

export const creator = {
  firstName: 'Thati',
  lastName: 'Prado',
  tagline: 'UGC PORTFOLIO',
  headline: 'Conteúdo autêntico que faz a sua marca parecer gente.',
  subheadline:
    'UGC, vídeos e fotos pensados pra feed, ads e stories — com a sua marca sempre no centro da história.',
  bio: '[Parágrafo curto contando sua história: há quanto tempo cria conteúdo, o que te diferencia e por que marcas confiam no seu olhar. Dois ou três frases, tom de conversa.]',
  email: 'seuemail@exemplo.com',
}

export const creatorFullName = [creator.firstName, creator.lastName].filter(Boolean).join(' ')

export const nav = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#videos', label: 'Vídeos' },
  { href: '#fotos', label: 'Fotos' },
  { href: '#trabalho', label: 'Como eu trabalho' },
  { href: '#marcas', label: 'Marcas' },
  { href: '#cases', label: 'Cases' },
]

export const whyList = [
  'Roteiro e edição pensados pra retenção',
  'Entrega rápida, sem perrengue de prazo',
  'Comunicação direta do briefing à entrega',
  'Conteúdo que converte, não só bonito',
]

export const niches = ['Beleza & Estética', 'Moda & Lifestyle', 'Casa & Decoração', 'UGC pago pra ads']

export const videos = [
  { client: 'Nome do Cliente', tag: 'Paid social' },
  { client: 'Nome do Cliente', tag: 'Orgânico' },
  { client: 'Nome do Cliente', tag: 'Review' },
  { client: 'Nome do Cliente', tag: 'Unboxing' },
  { client: 'Nome do Cliente', tag: 'Tutorial' },
]

export const steps = [
  { title: 'Briefing', text: 'A gente alinha objetivo, tom de voz e referências.' },
  { title: 'Roteiro', text: 'Construo o roteiro e envio pra sua aprovação.' },
  { title: 'Gravação', text: 'Gravo e edito com a sua identidade visual.' },
  { title: 'Entrega', text: 'Arquivos finais prontos pra subir, no prazo combinado.' },
]

export const brandLogos = [
  '/images/brands/chanel.png',
  '/images/brands/dove.png',
  '/images/brands/fenty-beauty.jpg',
  '/images/brands/lorealistart.jpg',
  '/images/brands/Nivea_logo.svg.webp',
  '/images/brands/philips.png',
  '/images/brands/cea.svg',
  '/images/brands/beyoung.jpg',
  '/images/brands/weza.jpg',
]

export const stats = [
  { value: '[50+]', label: 'marcas atendidas' },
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
