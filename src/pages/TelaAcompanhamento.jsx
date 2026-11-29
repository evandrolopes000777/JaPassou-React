import PropTypes from 'prop-types'
import LayoutPagina from '../components/LayoutPagina.jsx'
import ParadaRota from '../components/ParadaRota.jsx'
import estilos from './TelaAcompanhamento.module.css'

const ROTAS = {
  centro: {
    nome: 'Rota Centro', motorista: 'Carlos', onibus: 'N° 02', saida: '12:10', atualizadoHa: '10s', tempoAteSeuPonto: '10 min',
    paradas: [
      { nome: 'Garagem', tipo: 'garagem', percorrida: true },
      { nome: 'Ônibus 02 agora', tipo: 'onibus', percorrida: true },
      { nome: 'Praça Ayrton Senna', tipo: 'seu-ponto' },
      { nome: 'Subway' }, { nome: 'Rodoviária' }, { nome: 'Pastel do Bob' },
      { nome: 'Jardim Leonor Martins Miranda' },
      { nome: 'IFBA - Campus Irecê', tipo: 'destino' },
    ],
  },
  'bairro-sul': {
    nome: 'Rota Bairro Sul', motorista: 'Marcos', onibus: 'N° 05', saida: '12:10', atualizadoHa: '—', tempoAteSeuPonto: '—',
    paradas: [
      { nome: 'Garagem', tipo: 'garagem', percorrida: true },
      { nome: 'Ônibus 05 agora', tipo: 'onibus' }, { nome: 'Bairro Sul' },
      { nome: 'IFBA - Campus Irecê', tipo: 'destino' },
    ],
  },
  norte: {
    nome: 'Rota Norte', motorista: 'Ricardo', onibus: 'N° 07', saida: '17:30', atualizadoHa: '—', tempoAteSeuPonto: '—',
    paradas: [
      { nome: 'Garagem', tipo: 'garagem' }, { nome: 'Bairro Norte' },
      { nome: 'IFBA - Campus Irecê', tipo: 'destino' },
    ],
  },
}

function TelaAcompanhamento({ rota }) {
  const parametros = new URLSearchParams(rota.split('?')[1] || '')
  const rotaSelecionada = ROTAS[parametros.get('rota')]
  const rotaExibida = rotaSelecionada || {
    nome: 'Rota não encontrada', motorista: '—', onibus: '—', saida: '—',
    atualizadoHa: '—', tempoAteSeuPonto: '—', paradas: [],
  }

  return (
    <LayoutPagina titulo={rotaExibida.nome} enderecoVoltar="#/rotas">
      <div className={estilos.acompanhamento}>
        <div className={estilos.mapa} role="img" aria-label="Mapa com a posição do ônibus">
          <div className={estilos.avisoMapa}>Mapa em tempo real em breve</div>
        </div>

        <div className={estilos.lateralAcompanhamento}>
          <section className={estilos.painel} aria-label="Dados do ônibus">
            <dl className={estilos.dados}>
              <div><dt>Motorista</dt><dd>{rotaExibida.motorista}</dd></div>
              <div><dt>Ônibus</dt><dd>{rotaExibida.onibus}</dd></div>
              <div><dt>Saída</dt><dd>{rotaExibida.saida}</dd></div>
            </dl>
          </section>

          <section className={estilos.painel} aria-labelledby="titulo-itinerario">
            <h2 className={estilos.tituloItinerario} id="titulo-itinerario">Itinerário e posição do ônibus</h2>
            <div className={estilos.itinerario}>
              <div className={estilos.resumo}>
                <p>saiu {rotaExibida.saida}</p>
                <p>há {rotaExibida.atualizadoHa}</p>
                <p>seu ponto • {rotaExibida.tempoAteSeuPonto}</p>
              </div>
              <ol className={estilos.paradas}>
                {rotaExibida.paradas.map((parada, indice) => <ParadaRota key={`${parada.nome}-${indice}`} parada={parada} />)}
              </ol>
            </div>
          </section>
        </div>
      </div>
    </LayoutPagina>
  )
}

TelaAcompanhamento.propTypes = { rota: PropTypes.string }
TelaAcompanhamento.defaultProps = { rota: '' }

export default TelaAcompanhamento
