import PropTypes from 'prop-types'
import estilos from './EtiquetaSituacao.module.css'

const rotulosSituacao = {
  circulacao: 'Em Circulação',
  atrasado: 'Atrasado',
  parado: 'Ainda não saiu',
}

function EtiquetaSituacao({ apresentacao, situacao }) {
  return <span className={`${estilos.etiqueta} ${estilos[situacao]} ${estilos[apresentacao]}`}>{rotulosSituacao[situacao]}</span>
}

EtiquetaSituacao.propTypes = {
  apresentacao: PropTypes.oneOf(['rota', 'inicio']),
  situacao: PropTypes.oneOf(['circulacao', 'atrasado', 'parado']),
}

EtiquetaSituacao.defaultProps = {
  apresentacao: 'rota',
  situacao: 'parado',
}

export default EtiquetaSituacao
