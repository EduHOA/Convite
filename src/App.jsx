import { useEffect, useMemo, useState } from 'react'
import './App.css'

const convite = {
  para: 'Meu amor',
  titulo: 'Convocacao especial para uma noite perfeita',
  mensagem:
    'Voce foi oficialmente convidada para um encontro cheio de carinho, risadas e lembrancas lindas para guardar.',
  dataEvento: '2026-05-27T20:00:00-03:00',
  local: 'Minha casa',
  cardapio:
    'Jantar com muito amor, sobremesa favorita, filme abraçadinhos e vinho para brindar.',
  trilha: 'Nossas músicas favoritas.',
  traje: 'O look mais confortavel, com direito a cafune sem limites.',
}

const frasesRomanticas = [
  'Cada minuto com voce vira memoria favorita.',
  'Essa noite foi desenhada para nos dois.',
  'Tudo fica mais bonito quando voce sorri.',
  'Seu abraço e meu lugar preferido no mundo.',
]

const roteiroDaNoite = [
  { horario: '20:00', titulo: 'Jantar especial', detalhe: 'Mesa preparada com carinho.' },
  { horario: '21:15', titulo: 'Filme favorito', detalhe: 'Coberta, luz baixa e amor.' },
  { horario: '23:00', titulo: 'Brinde a nós', detalhe: 'Taças cheias, planos e boas risadas.' },
]

const textosBotaoFujao = [
  'Quero remarcar',
  'Nao me pega 😜',
  'Sou timido demais',
  'Hoje nao 😅',
  'Tenta outra vez',
]

const coracoes = Array.from({ length: 12 }, (_, indice) => ({
  id: indice,
  left: 8 + indice * 7.5,
  delay: (indice * 0.8).toFixed(1),
  duration: (6 + (indice % 4)).toFixed(1),
}))

function montarContagem(alvo, agora) {
  const diferenca = alvo.getTime() - agora.getTime()

  if (diferenca <= 0) {
    return 'Nosso encontro ja comecou. Corre para o abraço! 💖'
  }

  const totalSegundos = Math.floor(diferenca / 1000)
  const dias = Math.floor(totalSegundos / (60 * 60 * 24))
  const horas = Math.floor((totalSegundos % (60 * 60 * 24)) / (60 * 60))
  const minutos = Math.floor((totalSegundos % (60 * 60)) / 60)
  const segundos = totalSegundos % 60

  return `Faltam ${dias}d ${horas}h ${minutos}m ${segundos}s para o nosso momento.`
}

function App() {
  const [agora, setAgora] = useState(() => new Date())
  const [fraseIndex, setFraseIndex] = useState(0)
  const [resposta, setResposta] = useState('')
  const [fuga, setFuga] = useState({ x: 0, y: 0, tentativas: 0 })
  const numeroWhatsapp = '5544991413507'
  const mensagemWhatsapp = 'Como recusar?'

  const dataEvento = useMemo(() => new Date(convite.dataEvento), [])
  const dataFormatada = useMemo(
    () =>
      new Intl.DateTimeFormat('pt-BR', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        hour: '2-digit',
        minute: '2-digit',
      }).format(dataEvento),
    [dataEvento],
  )

  useEffect(() => {
    const relogio = setInterval(() => setAgora(new Date()), 1000)
    const trocaFrase = setInterval(() => {
      setFraseIndex((atual) => (atual + 1) % frasesRomanticas.length)
    }, 4500)

    return () => {
      clearInterval(relogio)
      clearInterval(trocaFrase)
    }
  }, [])

  const contagem = montarContagem(dataEvento, agora)

  const moverBotaoRemarcar = () => {
    const larguraTela = window.innerWidth
    const limiteX = larguraTela <= 420 ? 36 : larguraTela <= 640 ? 58 : 110
    const limiteY = larguraTela <= 420 ? 18 : larguraTela <= 640 ? 24 : 35
    const deslocamentoX = Math.floor(Math.random() * (limiteX * 2 + 1)) - limiteX
    const deslocamentoY = Math.floor(Math.random() * (limiteY * 2 + 1)) - limiteY

    setFuga((atual) => ({
      x: deslocamentoX,
      y: deslocamentoY,
      tentativas: atual.tentativas + 1,
    }))
  }

  const abrirWhatsapp = () => {
    const urlWhatsapp = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensagemWhatsapp)}`
    window.open(urlWhatsapp, '_blank', 'noopener,noreferrer')
    setResposta('Perfeito! Te chamei no WhatsApp 💌')
  }

  return (
    <main className="page">
      <div className="floating-hearts" aria-hidden="true">
        {coracoes.map((coracao) => (
          <span
            key={coracao.id}
            className="heart"
            style={{
              left: `${coracao.left}%`,
              animationDelay: `${coracao.delay}s`,
              animationDuration: `${coracao.duration}s`,
            }}
          >
            ❤
          </span>
        ))}
      </div>

      <article className="invitation">
        <p className="eyebrow">Convite especial para {convite.para}</p>
        <h1>{convite.titulo}</h1>
        <p className="intro">{convite.mensagem}</p>

        <p className="dynamic-phrase">"{frasesRomanticas[fraseIndex]}"</p>

        <div className="countdown" role="status" aria-live="polite">
          {contagem}
        </div>

        <ul className="details">
          <li>
            <span className="label">Quando:</span> {dataFormatada}
          </li>
          <li>
            <span className="label">Onde:</span> {convite.local}
          </li>
          <li>
            <span className="label">Cardapio:</span> {convite.cardapio}
          </li>
          <li>
            <span className="label">Trilha Sonora:</span> {convite.trilha}
          </li>
          <li>
            <span className="label">Traje:</span> {convite.traje}
          </li>
        </ul>

        <section className="timeline">
          <h2>Roteiro da nossa noite</h2>
          <div className="timeline-grid">
            {roteiroDaNoite.map((item) => (
              <article key={item.horario} className="timeline-card">
                <p className="timeline-time">{item.horario}</p>
                <p className="timeline-title">{item.titulo}</p>
                <p className="timeline-text">{item.detalhe}</p>
              </article>
            ))}
          </div>
        </section>

        <p className="question">Aceita esse encontro?</p>

        <div className="actions">
          <button
            type="button"
            className="btn btn-yes"
            onClick={abrirWhatsapp}
          >
            Aceito com amor
          </button>
          <button
            type="button"
            className="btn btn-no btn-no-runner"
            style={{ transform: `translate(${fuga.x}px, ${fuga.y}px)` }}
            onMouseEnter={moverBotaoRemarcar}
            onMouseDown={moverBotaoRemarcar}
            onTouchStart={moverBotaoRemarcar}
            onFocus={moverBotaoRemarcar}
            onClick={(evento) => {
              evento.preventDefault()
              moverBotaoRemarcar()
              setResposta('Boa tentativa 😏 Esse botao jura que remarcar nao e uma opcao.')
            }}
          >
            {textosBotaoFujao[fuga.tentativas % textosBotaoFujao.length]}
          </button>
        </div>

        {resposta && <p className="answer">{resposta}</p>}
      </article>
    </main>
  )
}

export default App
