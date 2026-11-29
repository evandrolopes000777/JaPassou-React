import PropTypes from 'prop-types'
import EtiquetaSituacao from './EtiquetaSituacao.jsx'
import estilos from './CartaoRota.module.css'

function CartaoRota({ favorita, aoAlternarFavorito, rota, variacao }) {
  const detalhes = variacao === 'favoritas' ? rota.detalheFavorita : rota.detalhe

  if (variacao === 'favoritas') {
    return (
      <li className={`${estilos.cartao} ${estilos.cartaoFavorito}`}>
        <div className={estilos.informacoesCartao}>
          <EtiquetaSituacao situacao={rota.situacao} />
          <h2 className={estilos.nomeCartao}>{rota.nome}</h2>
          <p className={estilos.detalheCartao}>{detalhes}</p>
        </div>
        <div className={estilos.botoes}>
          <a className={`${estilos.botaoAcao} ${estilos.primario}`} href={`#/acompanhamento?rota=${encodeURIComponent(rota.id)}`}>Ver ao vivo</a>
          <button
            className={`${estilos.botaoAcao} ${estilos.contorno}`}
            type="button"
            aria-label={`Remover ${rota.nome} dos favoritos`}
            onClick={() => aoAlternarFavorito(rota.id)}
          >Remover</button>
        </div>
      </li>
    )
  }

  return (
    <li className={estilos.cartao}>
      <div className={estilos.informacoesCartao}>
        <EtiquetaSituacao situacao={rota.situacao} />
        <h2 className={estilos.nomeCartao}>{rota.nome}</h2>
        <p className={estilos.detalheCartao}>{detalhes}</p>
      </div>
      <div className={estilos.acoesCartao}>
        <button
          className={`${estilos.botaoIcone} ${estilos.botaoFavorito}`}
          type="button"
          aria-pressed={favorita}
          aria-label={`${favorita ? 'Remover dos' : 'Adicionar aos'} favoritos: ${rota.nome}`}
          onClick={() => aoAlternarFavorito(rota.id)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" /></svg>
        </button>
        <a className={estilos.botaoIcone} href={`#/acompanhamento?rota=${encodeURIComponent(rota.id)}`} aria-label={`Ver detalhes: ${rota.nome}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </a>
      </div>
    </li>
  )
}

CartaoRota.propTypes = {
  favorita: PropTypes.bool,
  aoAlternarFavorito: PropTypes.func.isRequired,
  rota: PropTypes.shape({
    id: PropTypes.string.isRequired,
    nome: PropTypes.string.isRequired,
    situacao: PropTypes.oneOf(['circulacao', 'atrasado', 'parado']).isRequired,
    detalhe: PropTypes.string.isRequired,
    detalheFavorita: PropTypes.string.isRequired,
  }).isRequired,
  variacao: PropTypes.oneOf(['busca', 'favoritas']),
}

CartaoRota.defaultProps = {
  favorita: false,
  variacao: 'busca',
}

export default CartaoRota
