import { navegar } from '../navegacao.js'
import Botao from '../components/Botao.jsx'
import CampoFormulario from '../components/CampoFormulario.jsx'
import estilos from './Entrar.module.css'

function Entrar() {
  function tratarEnvio(evento) {
    evento.preventDefault()
    navegar('/inicio')
  }

  return (
    <main className={`${estilos.paginaEntrar} d-flex align-items-center justify-content-center min-vh-100`}>
      <section className={`${estilos.painelEntrar} w-100 d-flex flex-column justify-content-center`}>
        <header className="text-center">
          <h1 className={estilos.logoEntrar} id="entrar-titulo">
            <span className={estilos.logoEntrarJa}>Já</span><span className={estilos.logoEntrarNome}>Passou?</span>
          </h1>
        </header>
        <form onSubmit={tratarEnvio} aria-labelledby="entrar-titulo">
          <CampoFormulario
            classe="mb-3"
            identificador="email"
            rotulo="E-mail"
            classeRotulo={estilos.rotuloEntrar}
            nome="email"
            textoExemplo="seu@email.com"
            preenchimentoAutomatico="email"
            obrigatorio
            tipo="email"
          />
          <CampoFormulario
            classe="mb-3"
            identificador="senha"
            rotulo="Senha"
            classeRotulo={estilos.rotuloEntrar}
            nome="senha"
            textoExemplo="********"
            preenchimentoAutomatico="current-password"
            obrigatorio
            tipo="password"
          />
          <p className={`${estilos.esqueciSenha} text-center`}><a href="#" onClick={(evento) => evento.preventDefault()} className={estilos.linkEntrar}>Esqueci Minha Senha</a></p>
          <div className="d-grid gap-3">
            <Botao tipo="submit" classe={`btn ${estilos.botaoEntrar} ${estilos.botaoEntrarPrincipal}`}>Entrar</Botao>
            <Botao endereco="#/cadastro" variacao="secundario" classe={`btn ${estilos.botaoEntrar} ${estilos.botaoEntrarSecundario}`}>Criar Conta</Botao>
          </div>
        </form>
      </section>
    </main>
  )
}

export default Entrar
