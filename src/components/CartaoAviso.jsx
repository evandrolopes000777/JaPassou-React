import PropTypes from 'prop-types'
import estilos from './CartaoAviso.module.css'

function CartaoAviso({ categoria, detalhe, titulo, tom }) {
  return (
    <section className={estilos.aviso}>
      <h2 className={`${estilos.categoria} ${estilos[tom]}`}>{categoria}</h2>
      <div className={estilos.linhaTitulo}>
        <p className={estilos.destaque}>{titulo}</p>
        {detalhe && <p className={estilos.secundario}>{detalhe}</p>}
      </div>
      {tom !== 'comunicacao' && <hr className={estilos.linha} />}
    </section>
  )
}

CartaoAviso.propTypes = {
  categoria: PropTypes.string.isRequired,
  detalhe: PropTypes.string,
  titulo: PropTypes.string.isRequired,
  tom: PropTypes.oneOf(['importante', 'seguranca', 'comunicacao']),
}

CartaoAviso.defaultProps = {
  detalhe: '',
  tom: 'importante',
}

export default CartaoAviso
