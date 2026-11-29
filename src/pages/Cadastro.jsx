import { navegar } from '../navegacao.js'
import Botao from '../components/Botao.jsx'
import CampoFormulario from '../components/CampoFormulario.jsx'
import estilos from './Cadastro.module.css'

function Cadastro() {
  function tratarEnvio(evento) {
    evento.preventDefault()
    navegar('/entrar')
  }

  return (
    <main className={`${estilos.paginaCadastro} d-flex align-items-center justify-content-center min-vh-100`}>
      <section className={`${estilos.painelCadastro} w-100`}>
        <header>
          <a href="#/entrar" className={estilos.voltarCadastro} aria-label="Voltar para o entrar">
            <img src="/assets/icon/SVGs/voltar.svg" alt="" width="24" height="24" />
          </a>
          <h1 className={estilos.tituloCadastro} id="cadastro-titulo">Criar Conta</h1>
        </header>

        <form className={estilos.cadastroForm} onSubmit={tratarEnvio} aria-labelledby="cadastro-titulo">
          <CampoFormulario classe="mb-3" identificador="nome" rotulo="Nome Completo" classeRotulo={estilos.rotuloCadastro} nome="nome" preenchimentoAutomatico="name" obrigatorio />
          <CampoFormulario classe="mb-3" identificador="nascimento" rotulo="Data de Nascimento" classeRotulo={estilos.rotuloCadastro} nome="nascimento" preenchimentoAutomatico="bday" obrigatorio tipo="date" />
          <CampoFormulario classe="mb-3" identificador="email-cadastro" rotulo="E-Mail" classeRotulo={estilos.rotuloCadastro} nome="email" preenchimentoAutomatico="email" obrigatorio tipo="email" />
          <CampoFormulario classe="mb-3" identificador="senha-cadastro" rotulo="Senha" classeRotulo={estilos.rotuloCadastro} nome="senha" preenchimentoAutomatico="new-password" obrigatorio tipo="password" />
          <CampoFormulario classe="mb-3" identificador="confirmar-senha" rotulo="Confirme sua senha" classeRotulo={estilos.rotuloCadastro} nome="confirmar-senha" preenchimentoAutomatico="new-password" obrigatorio tipo="password" />
          <CampoFormulario classe="mb-4" identificador="instituicao" rotulo="Instituição de ensino" classeRotulo={estilos.rotuloCadastro} nome="instituicao" obrigatorio>
            <select className={`form-select ${estilos.campoCadastro} ${estilos.selecaoCadastro}`} id="instituicao" name="instituicao" defaultValue="ifba-irece" required>
              <option value="ifba-irece">IFBA - CAMPUS IRECÊ</option>
            </select>
          </CampoFormulario>

          <div className={`${estilos.termosCadastro} d-flex align-items-start gap-3 mb-4`}>
            <input type="checkbox" className={`form-check-input flex-shrink-0 m-0 ${estilos.caixaCadastro}`} id="termos" name="termos" required />
            <label htmlFor="termos" className={estilos.textoTermosCadastro}>
              Li e aceito os Termos de uso e a Política de privacidade, inclusive o uso dos meus dados de localização e de comparecimento.
            </label>
          </div>

          <div className="d-grid">
            <Botao tipo="submit" classe={`btn ${estilos.botaoCadastro}`}>Criar Conta</Botao>
          </div>
        </form>

        <footer className={`${estilos.rodapeCadastro} text-center`}>
          <p className="m-0">Já tenho conta <span aria-hidden="true">*</span>{' '}<a href="#/entrar" className={estilos.linkCadastro}>Entrar</a></p>
        </footer>
      </section>
    </main>
  )
}

export default Cadastro
