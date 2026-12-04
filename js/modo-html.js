/* =========================================================
   MODO DE DEMONSTRAÇÃO — HTML sem CSS

   Este arquivo é usado em noticia.html. Ao clicar na letra T,
   o JavaScript ativa ou desativa o arquivo css/style.css.

   addEventListener("click", ...) executa uma função quando há um clique.
   ========================================================= */

const botaoModoHTML = document.getElementById('alternar-html');
const folhaDeEstilo = document.querySelector('link[rel="stylesheet"][href*="style.css"]');

if (botaoModoHTML && folhaDeEstilo) {
  botaoModoHTML.addEventListener('click', () => {
    // Desativa ou reativa o CSS sem interromper o JavaScript do jornal.
    folhaDeEstilo.disabled = !folhaDeEstilo.disabled;

    const modoHTMLAtivo = folhaDeEstilo.disabled;

    // Mantém a letra T no título e informa a ação por acessibilidade.
    botaoModoHTML.setAttribute('aria-pressed', String(modoHTMLAtivo));
    botaoModoHTML.setAttribute(
      'aria-label',
      modoHTMLAtivo
        ? 'Voltar ao visual completo com CSS'
        : 'Ativar visualização somente em HTML'
    );
    botaoModoHTML.title = modoHTMLAtivo
      ? 'Voltar ao visual completo'
      : 'Alternar visualização HTML';
  });
}
