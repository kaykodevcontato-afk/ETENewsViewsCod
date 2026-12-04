/* ==========================================================================
   ETE NEWS — PÁGINA DE LEITURA (js/materia.js)

   Este arquivo encontra a notícia escolhida e mostra seu conteúdo em noticia.html.
   Ele usa o cadastro de js/noticias.js e as funções de js/utilidades.js.

   const cria uma variável que não será substituída por outro valor.
   ========================================================================== */

// 1. MOSTRA A DATA NO CABEÇALHO.
mostrarDataAtual();

// 2. IDENTIFICA QUAL NOTÍCIA FOI SOLICITADA.
// Exemplo de endereço: noticia.html?id=projetos-tecnologia
// URLSearchParams lê informações que aparecem depois do ? no endereço.
const parametros = new URLSearchParams(window.location.search);
const idDaNoticia = parametros.get('id');

// 3. LOCALIZA A NOTÍCIA E A ÁREA DE EXIBIÇÃO.
// find procura na lista a notícia cujo ID é igual ao recebido no endereço.
const noticia = NOTICIAS.find(item => item.id === idDaNoticia);
const areaMateria = document.getElementById('materia');

// 4. TRATA UM ENDEREÇO INVÁLIDO OU UMA NOTÍCIA INEXISTENTE.
if (!noticia) {
    document.title = 'Matéria não encontrada | ETE NEWS';
    areaMateria.innerHTML = `
        <h2>Matéria não encontrada</h2>
        <p>Volte ao jornal e escolha uma notícia.</p>
    `;
} else {
    // 5. MONTA O CONTEÚDO COMPLETO DA MATÉRIA.
    document.title = noticia.titulo + ' | ETE NEWS';

    // Cada parágrafo do cadastro é convertido em uma tag <p>.
    const paragrafos = (noticia.conteudo || [])
        .map(paragrafo => `<p>${escaparHTML(paragrafo)}</p>`)
        .join('');

    // Insere categoria, título, resumo, autoria, imagem e texto na página.
    areaMateria.innerHTML = `
        <div class="kicker">${escaparHTML(noticia.categoria)}</div>
        <h2>${escaparHTML(noticia.titulo)}</h2>
        <p class="article-summary">${escaparHTML(noticia.resumo)}</p>
        <p class="meta">
            Por ${escaparHTML(noticia.autor)} · ${formatarData(noticia.data)}
        </p>
        ${montarImagem(noticia, 'lead-art')}
        <div class="article-body">${paragrafos}</div>
    `;
}
