export const BUSINESS = {
  slug: 'tabuleiro-faro',
  storageKey: 'tabuleiro_faro_cart_v1',
  name: 'Tabuleiro · Comida para Levar',
  shortName: 'Tabuleiro',
  neighborhood: 'Faro · Algarve, Portugal',
  tagline: 'Comida tradicional portuguesa e algarvia feita no dia: Bacalhau com Natas, Bacalhau à Brás, Papas de Milho com Berbigão e salgados caseiros.',
  heroImage: '/images/hero.webp',
  heroAlt: 'Pratos tradicionais portugueses de bacalhau e marisco do Tabuleiro em Faro',
  heroOverlay: 'linear-gradient(100deg,rgba(15,20,25,0.93)_0%,rgba(15,20,25,0.74)_52%,rgba(15,20,25,0.44)_100%)',
  address: 'R. Gen. Teofilo da Trindade 35, 8000-357 Faro, Portugal',
  mapsUrl: 'https://www.google.com/maps/place/Tabuleiro/@37.0203152,-7.9311575,17z',
  hoursText: 'Segunda a Sexta · 11h às 14h',
  openLabel: 'Aberto agora',
  closedLabel: 'Seg a Sex · 11h às 14h',
  rating: '4,1',
  ratingLabel: '4,1 no Google · Faro',
  // WhatsApp de demonstração (substituir por 351968077436 na ativação oficial)
  whatsapp: '5511977044976',
  primaryCta: { label: 'Pratos do Dia', categoryId: 'pratos' },
  secondaryCta: { label: 'Salgados Caseiros', categoryId: 'salgados' },
  searchPlaceholder: 'Procurar bacalhau com natas, à brás, papas de milho, rissóis...',
  emptySearchHint: 'Experimente procurar por bacalhau, papas de milho, pastéis ou rissóis.',
  footerSubtext: 'Take-away tradicional em Faro de segunda a sexta entre as 11h e as 14h.',
  paymentSummary: 'MB Way, Multibanco, Dinheiro',
  orderTypes: [
    { id: 'retirada', label: 'Recolha na loja' },
    { id: 'delivery', label: 'Entrega ao domicílio' },
  ],
  deliveryFee: 5.0,
  deliveryFeeLabel: 'Taxa de Entrega (Motorista independente)',
  deliveryFeeNote:
    'Taxa de entrega fixa de 5,00 € destinada diretamente ao motorista independente (separada da faturação do restaurante).',
  payments: ['MB Way', 'Multibanco', 'Dinheiro'],
  highlights: [
    'Pratos típicos algarvios e portugueses (400g–500g) preparados frescos para o almoço',
    'Organiza encomendas entre as 11h e as 14h direto no WhatsApp sem perder chamadas',
    'Substitui o menu sem preços no Google Maps por uma ementa clara em Euro (€)',
  ],
  upgradeOffer: null,
  tutorialTitle: 'Como esta ementa faz o Tabuleiro vender mais',
  tutorialSteps: [
    { id: 'maps', iconName: 'smartphone', badge: '1 · Substitui preços a 0,00 € no Google Maps', title: 'Ementa profissional ligada ao vosso WhatsApp e canal', desc: 'Hoje o menu no Google aparece com 0,00 € e aponta apenas para um canal de WhatsApp. Agora o cliente vê cada prato de 400g/500g com o preço certo e encomenda em segundos.', tip: 'Funciona no Google Maps, Canal do WhatsApp e Instagram.' },
    { id: 'ticket', iconName: 'trending', badge: '2 · Pastéis de Bacalhau e Rissóis vendem como extra', title: 'Sobe o valor de cada encomenda de almoço', desc: 'Quem encomenda Bacalhau com Natas vê logo os Pastéis de Bacalhau e Rissóis de Camarão para juntar ao pedido.', tip: 'Mais faturação por cliente das 11h às 14h.' },
    { id: 'whatsapp', iconName: 'message', badge: '3 · Reserva rápida sem interromper a cozinha', title: 'Encomenda chega pronta para separar na hora', desc: 'Sem atender chamadas repetidas na hora de ponta do almoço.', sample: ['*NOVA ENCOMENDA - TABULEIRO FARO*', '*Cliente:* Sofia · *Modalidade:* Para levar', '- 1x Bacalhau com Natas (400g) (8,50 €)', '- 2x Rissóis de Camarão (3,60 €)', '*Total:* 12,10 € · *Pagamento:* MB Way'].join('\n') },
    { id: 'lucro', iconName: 'zap', badge: '4 · Zero comissões + atualização semanal', title: 'Pratos da semana sempre atualizados', desc: 'Sempre que mudar a ementa de 2ª a 6ª feira, a manutenção mensal atualiza tudo rapidamente pelo WhatsApp.', tip: 'Experimente simular uma encomenda agora!' },
  ],
}

export const CATEGORIES = [
  { id: 'pratos', name: 'Pratos Tradicionais (Take-Away)', subtitle: 'Porções de 400g a 500g feitas frescas para o almoço em Faro' },
  { id: 'salgados', name: 'Salgados Caseiros & Bebidas', subtitle: 'Pastéis de bacalhau, rissóis de camarão e acompanhamentos' },
]

export const FEATURED_IDS = ['bacalhau-natas', 'papas-berbigao', 'bacalhau-bras', 'rissois-camarao']
export const CROSS_SELL_DRINK_IDS = ['agua-faro', 'refri-faro']

export const ITEMS = [
  { id: 'bacalhau-natas', category: 'pratos', name: 'Bacalhau com Natas (400g)', price: 8.5, tag: 'Clássico', image: '/images/salmao-belle-meuniere.webp', desc: 'Bacalhau desfiado cremoso com batata aos cubos e natas gratinadas no forno.' },
  { id: 'papas-berbigao', category: 'pratos', name: 'Papas de Milho com Berbigão (500g)', price: 9.0, tag: '2ª e 4ª feira', image: '/images/baiao.webp', desc: 'Especialidade tradicional algarvia servida às segundas e quartas-feiras.' },
  { id: 'bacalhau-bras', category: 'pratos', name: 'Bacalhau à Brás', price: 8.5, tag: 'Quinta-feira', image: '/images/omelete.webp', desc: 'Bacalhau desfiado com batata palha caseira, cebola e ovo cremoso (à 5ª feira).' },
  { id: 'pasteis-bacalhau', category: 'salgados', name: 'Pastéis de Bacalhau Caseiros (2 unid.)', price: 3.5, tag: 'Caseiros', image: '/images/coxinha.webp', desc: 'Fritos dourados com bacalhau de qualidade e salsa fresca.' },
  { id: 'rissois-camarao', category: 'salgados', name: 'Rissóis de Camarão (2 unid.)', price: 3.6, image: '/images/pastel.webp', desc: 'Rissóis estaladiços recheados com creme de camarão.' },
  { id: 'refri-faro', category: 'salgados', name: 'Refrigerante Lata 33cl', price: 1.8, image: '/images/refri-lata.webp', desc: 'Bem fresco.' },
  { id: 'agua-faro', category: 'salgados', name: 'Água Mineral 50cl', price: 1.2, image: '/images/agua.webp', desc: 'Com ou sem gás.' },
]

export function formatBRL(value) { return Number(value).toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' }) }
export function isOpenNow() { const now = new Date(); if (now.getDay() === 0 || now.getDay() === 6) return false; const h = now.getHours(); return h >= 11 && h < 14 }
