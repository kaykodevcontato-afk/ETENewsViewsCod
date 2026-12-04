/* =========================================================
   MODO DE DEMONSTRAÇÃO — HTML sem CSS
   O clique na letra "T" do título ETE NEWS alterna a folha
   de estilos, permitindo comparar a estrutura HTML pura.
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
