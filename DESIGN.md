# DESIGN.md · Vidal & Rocha (site conceito)

Advocacia previdenciária. Público: gente mais velha, no celular, cansada de juridiquês e de resposta negativa do INSS.

## Direção: confiança calma
Marinho e dourado passam seriedade; o creme e as fotos de gente comum tiram o peso. Serifa nos títulos, uma palavra em itálico dourado por título. Nada de martelo, balança ou coluna grega.
Referências de princípio: Pinheiro & Goes (marinho e dourado no INSS), Aury Lopes Jr. (serifa, filetes finos, respiro).

## Cor
| Token | Valor | Uso |
|---|---|---|
| `--marinho` | `#13233D` | Topo, hero, linha da vida, fecho |
| `--ouro` | `#C9A55C` | Botões, itálicos sobre marinho, fio da linha |
| `--ouro-texto` | `#8A6A2B` | Itálicos e números sobre creme (contraste AA) |
| `--creme` | `#F6F2EA` | Fundo das seções claras |
| `--papel` | `#FFFDF9` | Cartões, equipe |
| `--tinta` | `#1D2330` | Texto |
| `--cinza` | `#596173` | Texto de apoio |

## Tipo
- **Títulos:** Source Serif 4 (variável, tamanho óptico), peso 500, uma palavra em itálico.
- **Texto:** Inter (variável), base 18 px.
- Fontes locais (`@fontsource`), `font-display: swap`.

## Forma
- Raio 24–28 px em fotos e cartões, botões em pílula.
- Filetes de 1 px; sombras longas e suaves (sem sombra dura).
- Alvos de toque: mínimo 44 px; botões principais 56 px; barra do WhatsApp 64 px.

## Fotos
Unsplash (ver `CREDITOS.md`): senhora sorrindo no hero, senhor com documentos em "Como funciona", senhor sorrindo no fecho.

## Movimento
- Uma curva: `cubic-bezier(.22,1,.36,1)`. Durações: 0,25 s (toque) e 0,8 s (entrada).
- **Entrada do hero:** linhas do título sobem de dentro da máscara, 90 ms entre elas; a foto aparece com leve escala. CSS puro.
- **Momento marcante:** linha da vida de trabalho. O fio dourado enche com a rolagem (GSAP ScrollTrigger, scrub), cada etapa acende, e no fim o cartão "Aposentadoria" fica claro.
- **Fecho:** luz girando no contorno do botão final.
- `prefers-reduced-motion`: sem animação, tudo já aceso.

## Conversão
- "Qual é a sua situação?": 6 situações, cada uma com mensagem pronta e editável no `wa.me?text=`.
- Barra fixa do WhatsApp no celular; botão flutuante no computador.

## Cuidados OAB
Sem promessa de resultado, sem preço, sem "ganhe". Número da OAB no rodapé e em cada advogado.
