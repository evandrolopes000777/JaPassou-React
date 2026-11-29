import { useEffect, useState } from 'react'
import Cadastro from './pages/Cadastro.jsx'
import Inicio from './pages/Inicio.jsx'
import Entrar from './pages/Entrar.jsx'
import TelaAcompanhamento from './pages/TelaAcompanhamento.jsx'
import TelaBusca from './pages/TelaBusca.jsx'
import Menu from './components/Menu.jsx'
import { obterRotaAtual } from './navegacao.js'
import './EstilosAplicacao.css'

function Aplicacao() {
  const [rota, definirRota] = useState(obterRotaAtual)

  useEffect(() => {
    function atualizarRota() {
      definirRota(obterRotaAtual())
    }

    window.addEventListener('hashchange', atualizarRota)
    return () => window.removeEventListener('hashchange', atualizarRota)
  }, [])

  const caminho = rota.split('?')[0]
  const telaInterna = ['/inicio', '/rotas', '/acompanhamento'].includes(caminho)
  const menuAtivo = caminho === '/acompanhamento' ? '/rotas' : caminho

  useEffect(() => {
    const titulos = {
      '/entrar': 'Entrar | JáPassou?',
      '/cadastro': 'Criar Conta | JáPassou?',
      '/inicio': 'Pagina Inicial',
      '/rotas': 'Rotas | JáPassou?',
      '/acompanhamento': 'Acompanhamento da rota | JáPassou?',
    }

    document.title = titulos[caminho] || titulos['/entrar']
    window.scrollTo(0, 0)
  }, [caminho])

  let tela
  if (caminho === '/cadastro') tela = <Cadastro />
  else if (caminho === '/inicio') tela = <Inicio />
  else if (caminho === '/rotas') tela = <TelaBusca />
  else if (caminho === '/acompanhamento') tela = <TelaAcompanhamento rota={rota} />
  else tela = <Entrar />

  return (
    <div className={`aplicacao${telaInterna ? ' aplicacaoComMenu' : ''}${caminho === '/inicio' ? ' aplicacaoInicio' : ''}`}>
      {telaInterna && <Menu ativo={menuAtivo} />}
      {tela}
    </div>
  )
}

export default Aplicacao
