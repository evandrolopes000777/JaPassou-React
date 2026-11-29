export function navegar(caminho) {
  window.location.hash = caminho
}

export function obterRotaAtual() {
  return window.location.hash.slice(1) || '/entrar'
}
