import { useState } from 'react'
import Botao from '../components/Botao.jsx'
import EtiquetaSituacao from '../components/EtiquetaSituacao.jsx'
import SeletorPresenca from '../components/SeletorPresenca.jsx'
import CartaoAviso from '../components/CartaoAviso.jsx'
import estilos from './Inicio.module.css'

const avisos = [
  { categoria: 'IMPORTANTE', titulo: 'Rota Centro muda na sexta *', detalhe: 'Obras na Av. Principal', tom: 'importante' },
  { categoria: 'SEGURANÇA', titulo: 'Uso Obrigatório de cinto durante todo o trajeto.', tom: 'seguranca' },
  { categoria: 'COMUNICAÇÃO', titulo: 'Nova Funcionalidade *', detalhe: 'confirme “Vou hoje” pelo app', tom: 'comunicacao' },
]

function Inicio() {
  const [presenca, setPresenca] = useState('vou-hoje')

  function tratarAlteracaoPresenca(evento) {
    setPresenca(evento.target.value)
  }

  function confirmarPresenca() {
    const escolha = presenca === 'vou-hoje' ? 'Vou Hoje' : 'Não Vou'
    window.alert(`Presença selecionada: ${escolha}`)
  }

  return (
    <main className={estilos.paginaInicio}>
      <img src="/assets/icon/SVGs/logo-fundo-amarelo.svg" alt="logo ja passou?" className={estilos.logo} />
      <h1 className={estilos.saudacaoAluno}>Oi, aluno!</h1>
      <h2 className={estilos.nomeCampus}>IFBA - Campus Irecê</h2>

      <section className={`${estilos.cartaoTransporte} card`} aria-label="Presença na rota">
        <header className={`${estilos.cabecalhoCartao} card-header`}>
          <EtiquetaSituacao apresentacao="inicio" situacao="circulacao" />
          <h2 className={estilos.nomeRota}>Rota Centro</h2>
        </header>

        <div className={estilos.containerEstimativa}>
          <div className={estilos.colunaInformacoes}>
            <p className={estilos.rotuloPequeno}>ESTIMATIVA</p>
            <h1 className={estilos.tempoEstimado}>10 MIN</h1>
          </div>
          <div className={estilos.colunaInformacoes}>
            <p className={estilos.rotuloPequeno}>ATÉ</p>
            <p className={estilos.destinoEstimado}>Ponto Ayrton Senna</p>
          </div>
        </div>

        <SeletorPresenca valor={presenca} aoAlterar={tratarAlteracaoPresenca} />
        <p className={estilos.textoAviso}>Você pode mudar até a saída do ônibus (12:10).</p>
        <div className={estilos.rodape}>
          <Botao endereco="#/acompanhamento?rota=centro" classe={`${estilos.botao} ${estilos.verNoMapa}`}>Ver No Mapa</Botao>
          <Botao tipo="button" variacao="contorno" classe={`${estilos.botao} ${estilos.alterar}`} aoClicar={confirmarPresenca}>Alterar Só Hoje</Botao>
        </div>
      </section>

      <section className={estilos.cartaoAvisos} aria-labelledby="mural-titulo">
        <div className={estilos.linhaTituloCartao}>
          <h1 className={estilos.tituloCartaoAvisos} id="mural-titulo">Mural de Avisos</h1>
          <p className={estilos.verTodos}><u>Ver Todos</u></p>
        </div>
        {avisos.map((aviso) => <CartaoAviso key={aviso.categoria} {...aviso} />)}
      </section>
    </main>
  )
}

export default Inicio
