/* ==========================================================================
   ETE NEWS — FUNÇÕES COMPARTILHADAS (js/utilidades.js)

   Uma função é um bloco de código que executa uma tarefa.
   As funções deste arquivo podem ser usadas na página inicial e na matéria.
   ========================================================================== */

// 1. FORMATAÇÃO DE DATA
// Converte AAAA-MM-DD em uma data legível no padrão brasileiro.
// FUNÇÃO: recebe uma data e devolve o formato usado no Brasil.
function formatarData(data) {
    return new Date(data + 'T12:00:00').toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
}

// 2. PROTEÇÃO DE TEXTO INSERIDO NO HTML
// Escapa caracteres especiais para que o texto não seja interpretado como HTML.
// FUNÇÃO: prepara o texto antes de inseri-lo na página.
function escaparHTML(texto) {
    const elemento = document.createElement('span');
    elemento.textContent = String(texto);

    return elemento.innerHTML
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// 3. LINK PARA A PÁGINA COMPLETA DA NOTÍCIA
// O ID identifica a notícia e encodeURIComponent protege caracteres especiais.
// FUNÇÃO: cria o endereço para abrir a notícia completa.
function linkNoticia(noticia) {
    return 'noticia.html?id=' + encodeURIComponent(noticia.id);
}

// 4. IMAGEM PADRÃO
// Ilustração vetorial usada quando uma matéria não possui fotografia.
const ILUSTRACAO = `
    <svg viewBox="0 0 680 400" preserveAspectRatio="xMidYMid slice"
         aria-hidden="true">
        <rect width="680" height="400" fill="#dad2c3"/>
        <path d="M0 345L160 170l113 105L412 100l268 245v55H0Z"
              fill="#b7ad9b"/>
        <path d="M0 375L210 245l122 84 113-110 235 156"
              fill="none" stroke="#867d70" stroke-width="9"/>
        <circle cx="120" cy="85" r="43" fill="#a22c2b"/>
        <text x="340" y="365" text-anchor="middle" fill="#4b463f"
              font-family="Georgia" font-size="25">
            ETE NEWS • IMAGEM ILUSTRATIVA
        </text>
    </svg>
`;

// 5. MONTAGEM DA IMAGEM
// Usa a foto cadastrada; se não existir, mostra um marcador ou a ilustração.
// FUNÇÃO: cria o HTML da imagem ou uma ilustração quando não há foto.
function montarImagem(noticia, classe) {
    let imagem;

    if (noticia.imagem) {
        imagem = `
            <img
                src="${escaparHTML(noticia.imagem)}"
                alt="Imagem da notícia: ${escaparHTML(noticia.titulo)}"
                title="Esta é uma imagem do ETE NEWS."
                loading="lazy"
                onerror="this.style.display='none'"
            >
        `;
    } else if (classe === 'thumb') {
        imagem = '<span class="placeholder" aria-hidden="true">✒</span>';
    } else {
        imagem = ILUSTRACAO;
    }

    const legenda = noticia.imagem ? 'Imagem da matéria' : 'Ilustração';

    return `
        <div class="${classe}">
            ${imagem}
            <span class="image-note">${legenda}</span>
        </div>
    `;
}

// 6. DATA ATUAL DO JORNAL
// Atualiza o elemento #data-hoje, caso ele exista na página aberta.
function mostrarDataAtual() {
    const areaData = document.getElementById('data-hoje');

    if (areaData) {
        areaData.textContent = new Date().toLocaleDateString('pt-BR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    }
}
