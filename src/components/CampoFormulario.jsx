import PropTypes from 'prop-types'
import estilos from './CampoFormulario.module.css'

function CampoFormulario({ preenchimentoAutomatico, children, classe, identificador, rotulo, classeRotulo, nome, aoAlterar, textoExemplo, obrigatorio, tipo, valor }) {
  return (
    <div className={`${estilos.campoFormulario} ${classe}`.trim()}>
      <label className={classeRotulo} htmlFor={identificador}>{rotulo}</label>
      {children || (
        <input
          autoComplete={preenchimentoAutomatico}
          className="form-control"
          id={identificador}
          name={nome}
          onChange={aoAlterar}
          placeholder={textoExemplo}
          required={obrigatorio}
          type={tipo}
          value={valor}
        />
      )}
    </div>
  )
}

CampoFormulario.propTypes = {
  preenchimentoAutomatico: PropTypes.string,
  children: PropTypes.node,
  classe: PropTypes.string,
  identificador: PropTypes.string.isRequired,
  rotulo: PropTypes.string.isRequired,
  classeRotulo: PropTypes.string,
  nome: PropTypes.string,
  aoAlterar: PropTypes.func,
  textoExemplo: PropTypes.string,
  obrigatorio: PropTypes.bool,
  tipo: PropTypes.string,
  valor: PropTypes.string,
}

CampoFormulario.defaultProps = {
  preenchimentoAutomatico: undefined,
  children: null,
  classe: '',
  classeRotulo: '',
  nome: undefined,
  aoAlterar: undefined,
  textoExemplo: undefined,
  obrigatorio: false,
  tipo: 'text',
  valor: undefined,
}

export default CampoFormulario
