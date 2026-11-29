import PropTypes from 'prop-types'
import estilos from './LayoutPagina.module.css'

function LayoutPagina({ enderecoVoltar, children, titulo }) {
  return (
    <main className={estilos.conteudo}>
      <div className={estilos.pagina}>
        <header className={estilos.topo}>
          <a className={estilos.botaoVoltar} href={enderecoVoltar} aria-label="Voltar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </a>
          <h1 className={estilos.tituloPagina}>{titulo}</h1>
        </header>
        {children}
      </div>
    </main>
  )
}

LayoutPagina.propTypes = {
  enderecoVoltar: PropTypes.string,
  children: PropTypes.node,
  titulo: PropTypes.string.isRequired,
}

LayoutPagina.defaultProps = {
  enderecoVoltar: '#/inicio',
  children: null,
}

export default LayoutPagina
