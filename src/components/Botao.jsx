import PropTypes from 'prop-types'
import estilos from './Botao.module.css'

function Botao({ children, classe, endereco, aoClicar, tipo, variacao }) {
  const classeBotao = `${estilos.botao} ${estilos[variacao]} ${classe}`.trim()

  if (endereco) {
    return <a className={classeBotao} href={endereco} onClick={aoClicar}>{children}</a>
  }

  return <button className={classeBotao} type={tipo} onClick={aoClicar}>{children}</button>
}

Botao.propTypes = {
  children: PropTypes.node.isRequired,
  classe: PropTypes.string,
  endereco: PropTypes.string,
  aoClicar: PropTypes.func,
  tipo: PropTypes.oneOf(['button', 'submit', 'reset']),
  variacao: PropTypes.oneOf(['primario', 'secundario', 'contorno']),
}

Botao.defaultProps = {
  classe: '',
  endereco: '',
  aoClicar: undefined,
  tipo: 'button',
  variacao: 'primario',
}

export default Botao
