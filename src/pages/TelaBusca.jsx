import { useMemo, useState } from 'react'
import LayoutPagina from '../components/LayoutPagina.jsx'
import CartaoRota from '../components/CartaoRota.jsx'
import estilos from './TelaBusca.module.css'

const ROTAS = [
  { id: 'centro', nome: 'Rota Centro', situacao: 'circulacao', instituicao: 'ifba-irece', detalhe: 'Praça → Campus · saiu 12:10', detalheFavorita: 'Ponto padrão: Ayrton Senna' },
  { id: 'bairro-sul', nome: 'Rota Bairro Sul', situacao: 'atrasado', instituicao: 'ifba-irece', detalhe: 'Partida prevista 12:10', detalheFavorita: 'Partida prevista 12:10' },
  { id: 'norte', nome: 'Rota Norte', situacao: 'parado', instituicao: 'ifba-irece', detalhe: 'Partida prevista 17:30', detalheFavorita: 'Partida prevista 17:30' },
]

const FAVORITOS_KEY = 'japassou:rotas-favoritas'
const FAVORITOS_INICIAIS = ['centro', 'norte']

function carregarFavoritos() {
  try {
    const favoritosSalvos = JSON.parse(localStorage.getItem(FAVORITOS_KEY))
    return Array.isArray(favoritosSalvos) ? favoritosSalvos : FAVORITOS_INICIAIS
  } catch {
    return FAVORITOS_INICIAIS
  }
}

function normalizarTexto(texto) {
  return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

function TelaBusca() {
  const [abaAtiva, definirAbaAtiva] = useState('buscar')
  const [busca, definirBusca] = useState('')
  const [instituicao, definirInstituicao] = useState('ifba-irece')
  const [favoritas, definirFavoritas] = useState(carregarFavoritos)

  function alternarFavorito(id) {
    definirFavoritas((atuais) => {
      const proximas = atuais.includes(id) ? atuais.filter((item) => item !== id) : [...atuais, id]
      try {
        localStorage.setItem(FAVORITOS_KEY, JSON.stringify(proximas))
      } catch {
        // Continua usando os favoritos da sessão se o armazenamento não estiver disponível.
      }
      return proximas
    })
  }

  function tratarAlteracaoBusca(evento) {
    definirBusca(evento.target.value)
  }

  function tratarAlteracaoInstituicao(evento) {
    definirInstituicao(evento.target.value)
  }

  const rotasFiltradas = useMemo(() => ROTAS.filter((rota) => {
    const instituicaoCorrespondente = rota.instituicao === instituicao
    const textoCorrespondente = normalizarTexto(`${rota.nome} ${rota.detalhe}`).includes(normalizarTexto(busca.trim()))
    return instituicaoCorrespondente && textoCorrespondente
  }), [instituicao, busca])

  const rotasFavoritas = ROTAS.filter((rota) => favoritas.includes(rota.id))

  return (
    <LayoutPagina titulo="Rotas" enderecoVoltar="#/inicio">
      <div className={estilos.controles}>
        <div className={estilos.abas} role="tablist" aria-label="Seção de rotas">
          <button className={estilos.aba} role="tab" id="aba-buscar" aria-controls="painel-buscar" aria-selected={abaAtiva === 'buscar'} type="button" onClick={() => definirAbaAtiva('buscar')}>Buscar</button>
          <button className={estilos.aba} role="tab" id="aba-favoritas" aria-controls="painel-favoritas" aria-selected={abaAtiva === 'favoritas'} type="button" onClick={() => definirAbaAtiva('favoritas')}>Favoritas ({favoritas.length})</button>
        </div>

        {abaAtiva === 'buscar' && (
          <div className={estilos.filtros}>
            <div className={estilos.campo}>
              <label htmlFor="filtro-instituicao">Instituição de ensino</label>
              <select id="filtro-instituicao" value={instituicao} onChange={tratarAlteracaoInstituicao}>
                <option value="ifba-irece">IFBA - CAMPUS IRECÊ</option>
              </select>
            </div>
            <div className={estilos.campo}>
              <label htmlFor="filtro-busca">Pesquisar Rota</label>
              <input type="search" id="filtro-busca" placeholder="Nome da rota ou bairro" autoComplete="off" value={busca} onChange={tratarAlteracaoBusca} />
            </div>
          </div>
        )}
      </div>

      <section id="painel-buscar" role="tabpanel" aria-labelledby="aba-buscar" hidden={abaAtiva !== 'buscar'}>
        <ul className={estilos.lista}>
          {rotasFiltradas.length > 0
            ? rotasFiltradas.map((rota) => <CartaoRota key={rota.id} rota={rota} favorita={favoritas.includes(rota.id)} aoAlternarFavorito={alternarFavorito} />)
            : <li className={estilos.vazio}>Nenhuma rota encontrada.</li>}
        </ul>
      </section>

      <section id="painel-favoritas" role="tabpanel" aria-labelledby="aba-favoritas" hidden={abaAtiva !== 'favoritas'}>
        <ul className={estilos.lista}>
          {rotasFavoritas.length > 0
            ? rotasFavoritas.map((rota) => <CartaoRota key={rota.id} rota={rota} favorita variacao="favoritas" aoAlternarFavorito={alternarFavorito} />)
            : <li className={estilos.vazio}>Você ainda não tem rotas favoritas.</li>}
        </ul>
      </section>
    </LayoutPagina>
  )
}

export default TelaBusca
