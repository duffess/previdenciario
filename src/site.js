// Dados do escritório. Tudo que for [preencher] vem do cliente (ver PENDENCIAS.md).
export const SITE = {
  nome: 'Vidal & Rocha',
  nomeCompleto: 'Vidal & Rocha Advocacia Previdenciária',
  // [preencher] número real do WhatsApp com DDI e DDD, só dígitos. Este é provisório.
  whatsapp: '5521900000000',
  oab: 'OAB/[preencher UF] [preencher nº]',
  endereco: '[preencher endereço]',
  horario: '[preencher horário]',
}

export const wa = (texto) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(texto)}`

export const MSG_PADRAO =
  'Olá! Vi o site de vocês e quero contar o meu caso com o INSS.'
