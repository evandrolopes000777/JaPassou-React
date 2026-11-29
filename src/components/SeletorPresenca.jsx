import PropTypes from 'prop-types'
import estilos from './SeletorPresenca.module.css'

function SeletorPresenca({ aoAlterar, valor }) {
  return (
    <div className={estilos.seletorPresenca}>
      <input type="radio" name="presenca" id="vou-hoje" checked={valor === 'vou-hoje'} onChange={aoAlterar} value="vou-hoje" />
      <label className={estilos.opcao} htmlFor="vou-hoje">Vou Hoje</label>
      <input type="radio" name="presenca" id="nao-vou" checked={valor === 'nao-vou'} onChange={aoAlterar} value="nao-vou" />
      <label className={estilos.opcao} htmlFor="nao-vou">Não Vou</label>
    </div>
  )
}

SeletorPresenca.propTypes = {
  aoAlterar: PropTypes.func.isRequired,
  valor: PropTypes.oneOf(['vou-hoje', 'nao-vou']),
}

SeletorPresenca.defaultProps = { valor: 'vou-hoje' }

export default SeletorPresenca
