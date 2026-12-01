import { useEffect, useRef, useState } from 'react'
import { SITE, wa, MSG_PADRAO } from './site.js'

// Fotos do Unsplash (licença livre), servidas já em WebP no tamanho certo. Créditos em CREDITOS.md.
const foto = (id, w) => `https://images.unsplash.com/photo-${id}?w=${w}&q=70&fm=webp&fit=crop`
const srcset = (id, ws) => ws.map((w) => `${foto(id, w)} ${w}w`).join(', ')
const FOTO_HERO = '1758686254593-7c4cd55b2621'
const FOTO_DOCS = '1747246680560-b4a84a925603'
const FOTO_FINAL = '1758686253859-8ef7e940096e'

const SITUACOES = [
  {
    id: 'negado',
    titulo: 'Benefício negado',
    msg: 'Olá! Tive um benefício negado pelo INSS e quero entender se dá pra recorrer.',
  },
  {
    id: 'aposentadoria',
    titulo: 'Quero me aposentar',
    msg: 'Olá! Quero saber se já posso me aposentar e qual é a melhor regra pra mim.',
  },
  {
    id: 'bpc',
    titulo: 'BPC / LOAS',
    msg: 'Olá! Quero saber se eu (ou alguém da minha família) tenho direito ao BPC/LOAS.',
  },
  {
    id: 'saude',
    titulo: 'Não consigo trabalhar',
    msg: 'Olá! Estou sem poder trabalhar por um problema de saúde e quero saber sobre o auxílio do INSS.',
  },
  {
    id: 'pensao',
    titulo: 'Pensão por morte',
    msg: 'Olá! Perdi uma pessoa da família e quero saber sobre a pensão por morte.',
  },
  {
    id: 'revisao',
    titulo: 'Revisar o que recebo',
    msg: 'Olá! Já recebo do INSS e quero saber se o valor pode ser revisado.',
  },
]

const VIDA = [
  { n: '01', t: 'Carteira assinada', d: 'Cada emprego registrado entra na conta. Até os mais antigos, de quando você era jovem.' },
  { n: '02', t: 'Trabalho na roça', d: 'Atividade rural também pode contar como tempo, desde que dê para comprovar.' },
  { n: '03', t: 'Bico, autônomo, MEI', d: 'Se você pagou o INSS por conta própria, esse tempo também é seu.' },
  { n: '04', t: 'Serviço militar', d: 'O tempo no quartel pode ser somado à sua contagem.' },
  { n: '05', t: 'Afastamento por saúde', d: 'Período recebendo auxílio pode contar, dependendo de como aconteceu.' },
]

const DOCS = [
  'RG e CPF',
  'Todas as carteiras de trabalho, até as velhas',
  'Extrato do CNIS (tira no aplicativo Meu INSS)',
  'A carta do INSS, se o pedido foi negado',
  'Laudos e exames, se o caso for de saúde',
]

const FAQ = [
  {
    q: 'O que é o CNIS?',
    a: 'É o extrato com todo o seu histórico de contribuições ao INSS. Você tira pelo aplicativo ou pelo site Meu INSS, com a senha do gov.br.',
  },
  {
    q: 'Meu pedido foi negado. Ainda dá tempo?',
    a: 'Para recorrer dentro do próprio INSS, o prazo é de 30 dias a partir do dia em que você soube da decisão. Passou desse prazo? Ainda pode haver outro caminho, vale conversar.',
  },
  { q: 'Quanto custa a primeira conversa?', a: '[preencher]' },
  { q: 'Preciso ir até o escritório?', a: '[preencher]' },
]

function Header() {
  return (
    <header className="topo">
      <a className="marca" href="#inicio">
        <span className="marca-nome">
          {SITE.nome}
          <small>Advocacia previdenciária</small>
        </span>
      </a>
      <nav className="topo-nav" aria-label="Seções">
        <a href="#situacao">Sua situação</a>
        <a href="#tempo">Tempo de contribuição</a>
        <a href="#como">Como funciona</a>
        <a href="#duvidas">Dúvidas</a>
      </nav>
      <a className="btn btn-ouro topo-cta" href={wa(MSG_PADRAO)} target="_blank" rel="noopener">
        Falar no WhatsApp
      </a>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-titulo">
      <div className="hero-texto">
        <p className="kicker entra" style={{ '--i': 0 }}>Advocacia previdenciária · INSS</p>
        <h1 id="hero-titulo" className="hero-titulo">
          <span className="linha"><span className="entra" style={{ '--i': 1 }}>Teve o benefício</span></span>
          <span className="linha">
            <span className="entra" style={{ '--i': 2 }}>
              <em>negado</em> pelo INSS?
            </span>
          </span>
        </h1>
        <p className="hero-sub entra" style={{ '--i': 3 }}>
          Não pare na primeira resposta. A gente olha o seu caso, explica em palavras simples e diz qual é o caminho.
        </p>
        <div className="hero-acoes entra" style={{ '--i': 4 }}>
          <a className="btn btn-ouro btn-grande" href={wa(MSG_PADRAO)} target="_blank" rel="noopener">
            Contar meu caso no WhatsApp
          </a>
          <a className="btn btn-claro btn-grande" href="#situacao">
            Escolher a minha situação
          </a>
        </div>
        <ul className="hero-selos entra" style={{ '--i': 5 }}>
          <li>Aposentadoria</li>
          <li>BPC/LOAS</li>
          <li>Auxílio por incapacidade</li>
          <li>Pensão por morte</li>
        </ul>
      </div>
      <figure className="hero-foto entra" style={{ '--i': 2 }}>
        <img
          src={foto(FOTO_HERO, 900)}
          srcSet={srcset(FOTO_HERO, [480, 720, 960, 1200])}
          sizes="(min-width: 960px) 44vw, 92vw"
          width="900"
          height="1100"
          alt="Senhora sorrindo, de braços cruzados, na sala de casa"
          fetchPriority="high"
        />
        <figcaption className="hero-aviso">
          <b>Pedido negado?</b>
          <span>O prazo para recorrer no INSS é de 30 dias.</span>
        </figcaption>
      </figure>
    </section>
  )
}

function Situacoes() {
  const [atual, setAtual] = useState(SITUACOES[0])
  const [texto, setTexto] = useState(SITUACOES[0].msg)
  const escolher = (s) => {
    setAtual(s)
    setTexto(s.msg)
  }
  return (
    <section className="situacao" id="situacao" aria-labelledby="sit-titulo">
      <div className="wrap">
        <h2 id="sit-titulo" className="titulo-secao">Qual é a sua <em>situação?</em></h2>
        <p className="lead">Toque na que parece com a sua. A mensagem já sai escrita, é só enviar.</p>
        <div className="chips" role="radiogroup" aria-label="Situações">
          {SITUACOES.map((s) => (
            <button
              key={s.id}
              type="button"
              role="radio"
              aria-checked={atual.id === s.id}
              className={'chip' + (atual.id === s.id ? ' on' : '')}
              onClick={() => escolher(s)}
            >
              {s.titulo}
            </button>
          ))}
        </div>
        <div className="zap" aria-live="polite">
          <div className="zap-topo">
            <span className="zap-avatar" aria-hidden="true">V&amp;R</span>
            <span>
              <b>{SITE.nome}</b>
              <small>responde pelo WhatsApp</small>
            </span>
          </div>
          <div className="zap-corpo">
            <label className="sr" htmlFor="msg">Mensagem que vai pelo WhatsApp</label>
            <textarea
              key={atual.id}
              id="msg"
              className="zap-bolha"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              rows={4}
            />
            <p className="zap-dica">Pode mudar o texto se quiser.</p>
          </div>
          <a className="btn btn-sinal btn-grande zap-enviar" href={wa(texto)} target="_blank" rel="noopener">
            Enviar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

function LinhaDaVida() {
  const ref = useRef(null)
  useEffect(() => {
    let ctx
    let alive = true
    ;(async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      if (!alive) return
      gsap.registerPlugin(ScrollTrigger)
      ctx = gsap.context(() => {
        const mm = gsap.matchMedia()
        mm.add('(prefers-reduced-motion: no-preference)', () => {
          gsap.fromTo(
            '.vida-fio-cheio',
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: { trigger: '.vida-lista', start: 'top 60%', end: 'bottom 60%', scrub: 0.4 },
            },
          )
          gsap.utils.toArray('.vida-item').forEach((el) => {
            ScrollTrigger.create({
              trigger: el,
              start: 'top 60%',
              onEnter: () => el.classList.add('on'),
              onLeaveBack: () => el.classList.remove('on'),
            })
          })
        })
        mm.add('(prefers-reduced-motion: reduce)', () => {
          gsap.utils.toArray('.vida-item').forEach((el) => el.classList.add('on'))
        })
      }, ref)
    })()
    return () => {
      alive = false
      ctx?.revert()
    }
  }, [])

  return (
    <section className="vida" id="tempo" ref={ref} aria-labelledby="vida-titulo">
      <div className="wrap">
        <h2 id="vida-titulo" className="titulo-secao titulo-claro">
          A sua vida de trabalho <em>conta inteira.</em>
        </h2>
        <p className="lead lead-claro">
          Muita gente tem tempo que o INSS ainda não somou. Olhe se algum destes passou pela sua vida:
        </p>
        <div className="vida-trilho">
        <span className="vida-fio" aria-hidden="true">
          <span className="vida-fio-cheio" />
        </span>
        <ol className="vida-lista">
          {VIDA.map((v) => (
            <li className="vida-item" key={v.n}>
              <span className="vida-ponto" aria-hidden="true" />
              <span className="vida-n" aria-hidden="true">{v.n}</span>
              <h3>{v.t}</h3>
              <p>{v.d}</p>
            </li>
          ))}
          <li className="vida-item vida-fim">
            <span className="vida-ponto" aria-hidden="true" />
            <h3>Aposentadoria</h3>
            <p>Somando tudo direito, a conta pode mudar. Vamos olhar a sua?</p>
            <a
              className="btn btn-preto btn-grande"
              href={wa('Olá! Quero que vocês olhem o meu tempo de contribuição pra aposentadoria.')}
              target="_blank"
              rel="noopener"
            >
              Ver o meu tempo
            </a>
          </li>
        </ol>
        </div>
      </div>
    </section>
  )
}

function Passos() {
  return (
    <section className="passos" id="como" aria-labelledby="passos-titulo">
      <div className="wrap">
        <div className="passos-topo">
          <h2 id="passos-titulo" className="titulo-secao">
            Como <em>funciona</em>
          </h2>
          <img
            className="passos-foto"
            src={foto(FOTO_DOCS, 800)}
            srcSet={srcset(FOTO_DOCS, [480, 800, 1100])}
            sizes="(min-width: 960px) 46vw, 92vw"
            width="800"
            height="560"
            loading="lazy"
            alt="Senhor de óculos lendo documentos na mesa"
          />
        </div>
        <ol className="passos-lista">
          <li>
            <span className="passo-n">1</span>
            <h3>Você manda uma mensagem</h3>
            <p>Conta o que aconteceu do seu jeito, por texto ou áudio.</p>
          </li>
          <li>
            <span className="passo-n">2</span>
            <h3>A gente olha os documentos</h3>
            <p>Com o CNIS e as carteiras, dá para ver o que o INSS contou e o que ficou de fora.</p>
          </li>
          <li>
            <span className="passo-n">3</span>
            <h3>Você entende o caminho</h3>
            <p>Explicamos as opções sem juridiquês, e você decide com calma.</p>
          </li>
        </ol>
        <div className="docs">
          <h3>Já pode ir separando</h3>
          <ul>
            {DOCS.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Equipe() {
  return (
    <section className="equipe" aria-labelledby="equipe-titulo">
      <div className="wrap">
        <h2 id="equipe-titulo" className="titulo-secao">Quem vai <em>atender</em> você</h2>
        <div className="equipe-grid">
          {['Vidal', 'Rocha'].map((n) => (
            <article className="pessoa" key={n}>
              <div className="pessoa-foto" aria-hidden="true">{n[0]}</div>
              <h3>[preencher nome] {n}</h3>
              <p className="pessoa-oab">OAB/[preencher UF] [preencher nº]</p>
              <p>[preencher: um parágrafo curto sobre a experiência com direito previdenciário]</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="faq" id="duvidas" aria-labelledby="faq-titulo">
      <div className="wrap">
        <h2 id="faq-titulo" className="titulo-secao">Perguntas que <em>todo mundo</em> faz</h2>
        {FAQ.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Final() {
  return (
    <section className="final" aria-labelledby="final-titulo">
      <div className="wrap">
        <div className="final-topo">
          <div>
            <h2 id="final-titulo" className="final-titulo">
              Conte o seu caso. <em>A gente explica o caminho.</em>
            </h2>
            <a className="btn btn-ouro btn-grande btn-luz" href={wa(MSG_PADRAO)} target="_blank" rel="noopener">
              Falar no WhatsApp
            </a>
          </div>
          <img
            className="final-foto"
            src={foto(FOTO_FINAL, 700)}
            srcSet={srcset(FOTO_FINAL, [480, 700, 1000])}
            sizes="(min-width: 960px) 36vw, 92vw"
            width="700"
            height="780"
            loading="lazy"
            alt="Senhor sorrindo, estendendo a mão para um cumprimento"
          />
        </div>
        <div className="onde">
          <div>
            <h3>Onde estamos</h3>
            <p>{SITE.endereco}</p>
            <p>{SITE.horario}</p>
          </div>
          <div className="mapa" role="img" aria-label="Mapa do escritório (entra com o endereço)">
            <span>Mapa do Google entra aqui com o endereço [preencher]</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Rodape() {
  return (
    <footer className="rodape">
      <div className="wrap">
        <p>
          <b>{SITE.nomeCompleto}</b> · {SITE.oab}
        </p>
        <p>Conteúdo informativo. Cada caso é analisado de forma individual.</p>
        <p>Site conceito · escritório fictício.</p>
        <p>
          site por <a href="https://somospiq.com" target="_blank" rel="noopener">piq.</a>
        </p>
      </div>
    </footer>
  )
}

function BarraWhats() {
  return (
    <a className="barra-zap" href={wa(MSG_PADRAO)} target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22">
        <path
          fill="currentColor"
          d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z"
        />
      </svg>
      Falar no WhatsApp
    </a>
  )
}

export default function App() {
  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Situacoes />
        <LinhaDaVida />
        <Passos />
        <Equipe />
        <Faq />
        <Final />
      </main>
      <Rodape />
      <BarraWhats />
    </>
  )
}
