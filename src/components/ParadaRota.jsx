import PropTypes from 'prop-types'
import estilos from './ParadaRota.module.css'

const classesDaParada = {
  garagem: estilos.paradaGaragem,
  onibus: estilos.paradaOnibus,
  'seu-ponto': estilos.paradaDoAluno,
  destino: estilos.paradaDestino,
}

function ParadaRota({ parada }) {
  const nomesClasses = [estilos.parada, classesDaParada[parada.tipo]]
  if (parada.percorrida) nomesClasses.push(estilos.paradaPercorrida)

  return (
    <li className={nomesClasses.filter(Boolean).join(' ')}>
      <span>{parada.nome}</span>
      <span className={estilos.pontoParada} aria-hidden="true" />
    </li>
  )
}

ParadaRota.propTypes = {
  parada: PropTypes.shape({
    nome: PropTypes.string.isRequired,
    tipo: PropTypes.oneOf(['garagem', 'onibus', 'seu-ponto', 'destino']),
    percorrida: PropTypes.bool,
  }).isRequired,
}

ParadaRota.defaultProps = {}

export default ParadaRota
