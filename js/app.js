/* ==========================================================================
   ETE NEWS — INTERAÇÕES (js/app.js)

   JavaScript adiciona comportamento ao site. Neste arquivo estão: busca,
   filtro por categoria, contador de notícias e botão para desligar o CSS.

   HTML = estrutura e conteúdo. CSS = aparência. JavaScript = interações.
   ========================================================================== */

// LISTA: categorias que o visitante pode selecionar no menu.
const categoriasDisponiveis = [
    'Todas',
    'Escola',
    'Tecnologia',
    'Projetos',
    'Eventos',
    'Games'
];

// getElementById procura no HTML um elemento pelo valor do atributo id.
const campoBusca = document.getElementById('termo');
const formularioBusca = document.getElementById('busca');
const listaNoticias = document.querySelectorAll('[data-noticia]');
const noticiaDestaque = document.querySelector('[data-destaque]');
const contador = document.getElementById('contador');
const tituloNoticias = document.getElementById('titulo-noticias');
const mensagemVazia = document.getElementById('mensagem-vazia');

/* 1. LÊ A CATEGORIA ESCOLHIDA NO ENDEREÇO DA PÁGINA. */
const parametros = new URLSearchParams(window.location.search);
const categoriaSolicitada = parametros.get('categoria');

const categoriaAtual = categoriasDisponiveis.includes(categoriaSolicitada)
    ? categoriaSolicitada
    : 'Todas';

/* 2. MARCA A CATEGORIA ATIVA NO MENU. */
document.querySelectorAll('[data-cat]').forEach((link) => {
    const estaAtivo = link.dataset.cat === categoriaAtual;

    link.classList.toggle('active', estaAtivo);
    link.setAttribute('aria-current', estaAtivo ? 'page' : 'false');
});

/* 3. ATUALIZA OS ELEMENTOS QUE JÁ EXISTEM NO HTML. */
// FUNÇÃO PRINCIPAL: verifica a categoria e o texto digitado.
function filtrarNoticias() {
    const termo = campoBusca.value
        .trim()
        .toLocaleLowerCase('pt-BR');

    let quantidadeEncontrada = 0;

    /* Filtra os cartões sem criar ou substituir o conteúdo HTML. */
    listaNoticias.forEach((noticia) => {
        const categoria = noticia.dataset.categoria;
        const texto = noticia.textContent
            .toLocaleLowerCase('pt-BR');

        const correspondeCategoria =
            categoriaAtual === 'Todas' || categoria === categoriaAtual;

        const correspondeBusca = texto.includes(termo);
        const deveMostrar = correspondeCategoria && correspondeBusca;

        noticia.hidden = !deveMostrar;

        if (deveMostrar) {
            quantidadeEncontrada += 1;
        }
    });

    /* O destaque também é filtrado, mas seu conteúdo não é recriado. */
    if (noticiaDestaque) {
        const categoriaDestaque = noticiaDestaque.dataset.categoria;
        const textoDestaque = noticiaDestaque.textContent
            .toLocaleLowerCase('pt-BR');

        const destaqueNaCategoria =
            categoriaAtual === 'Todas'
            || categoriaDestaque === categoriaAtual;

        const destaqueNaBusca = textoDestaque.includes(termo);

        noticiaDestaque.hidden =
            !(destaqueNaCategoria && destaqueNaBusca);
    }

    /* Atualiza título, contador e aviso de lista vazia. */
    tituloNoticias.textContent = categoriaAtual === 'Todas'
        ? 'Últimas notícias'
        : `Notícias de ${categoriaAtual}`;

    contador.textContent = `${quantidadeEncontrada} matéria(s)`;
    mensagemVazia.hidden = quantidadeEncontrada > 0;
}

/* 4. PESQUISA ENQUANTO O VISITANTE DIGITA. */
// input acontece sempre que o visitante digita no campo de busca.
campoBusca.addEventListener('input', filtrarNoticias);

/* 5. PERMITE PESQUISAR TAMBÉM AO PRESSIONAR ENTER. */
formularioBusca.addEventListener('submit', (evento) => {
    evento.preventDefault();
    filtrarNoticias();
});

/* 6. ALTERNAR ENTRE O SITE ESTILIZADO E O HTML PURO. */
const folhaDeEstilo = document.querySelector('link[rel="stylesheet"]');
const botaoAlternarCss = document.getElementById('alternar-css');

botaoAlternarCss.addEventListener('click', () => {
    /* disabled=true desativa a folha CSS sem remover o arquivo da página. */
    folhaDeEstilo.disabled = !folhaDeEstilo.disabled;

    const cssDesativado = folhaDeEstilo.disabled;

    /* Atualiza a acessibilidade e a descrição da ação do botão. */
    botaoAlternarCss.setAttribute('aria-pressed', String(cssDesativado));
    botaoAlternarCss.setAttribute(
        'aria-label',
        cssDesativado
            ? 'Ativar estilos e voltar ao visual do site'
            : 'Desativar estilos e visualizar HTML puro'
    );
    botaoAlternarCss.title = cssDesativado
        ? 'Ativar CSS novamente'
        : 'Visualizar HTML puro';
});

/* 7. APLICA A CATEGORIA INFORMADA NA URL AO ABRIR A PÁGINA. */
filtrarNoticias();
