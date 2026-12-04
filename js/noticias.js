/* ==========================================================================
   ETE NEWS — CADASTRO DE NOTÍCIAS (js/noticias.js)
   EDITE ESTE ARQUIVO PARA PUBLICAR OU ALTERAR MATÉRIAS.
   Cada objeto dentro do array NOTICIAS representa uma notícia do jornal.

   CAMPOS:
   id        = identificador único usado no endereço da matéria.
   categoria = Todas não é cadastro; use Escola, Tecnologia, Projetos,
               Eventos ou Games.
   titulo    = manchete exibida no site.
   resumo    = texto curto exibido nos cartões e no destaque.
   data      = formato AAAA-MM-DD.
   autor     = responsável pelo texto.
   imagem    = endereço da imagem ou caminho dentro de assets/imagens/.
   destaque  = true para priorizar a matéria no topo da categoria.
   conteudo  = lista de parágrafos da matéria completa.

   COMO ADICIONAR:
   1. Copie um objeto completo.
   2. Cole antes do fechamento ]; do array.
   3. Altere os campos e use um id que ainda não exista.
   4. Separe os objetos com vírgula.
   ========================================================================== */

const NOTICIAS = [
    {
        id: 'projetos-tecnologia',
        categoria: 'Tecnologia',
        titulo: 'Maiores ataques hackers de 2026: 11 invasões e vazamentos até setembro',
        resumo: 'Chatbot da Meta entregou contas do Instagram, o Canvas parou em semana de provas e uma checadora de documentos perdeu 153 milhões de carteiras. Em quatro casos, bastou uma credencial válida.',
        data: '2026-11-13',
        autor: 'Redação ETE NEWS',
        // [FOTO] Troque o endereço abaixo pela URL da foto ou caminho em assets/imagens/.
        imagem: 'https://images.antihype.com.br/posts/220b3d/maiores-ataques-hackers-2026-vazamentos-93b5d5.webp?w=1600',
        destaque: true,
        conteudo: [
            'A tecnologia oferece novas formas de investigar desafios do cotidiano e propor soluções para a comunidade. Este texto é um exemplo de como apresentar projetos desenvolvidos por estudantes.',
            'Na versão definitiva do jornal, esta matéria poderá trazer entrevistas com equipes, fotografias de atividades e informações sobre os resultados alcançados.',
            'Substitua estes parágrafos por informações conferidas com as fontes e autorizadas para publicação.'
    ]
    },
    {
        id: 'Tempestade solar',
        categoria: 'Eventos',
        titulo: 'Tempestade solar que assusta celulares é G1, a mais fraca da escala da NOAA',
        resumo: 'Pico vem de um buraco no Sol e cai das 18h às 21h de quinta e da 0h às 3h de sexta. Ligação e 4G não passam pela camada que ela agita, e aurora fica longe do Brasil.',
        data: '2026-11-26',
        autor: 'Redação ETE NEWS',
        // [FOTO] Troque o endereço abaixo pela URL da foto ou caminho em assets/imagens/.
        imagem: 'https://images.antihype.com.br/posts/2074ff/external/tempestade-solar-g1-fim-de-semana-celular-gps-brasil-c3c2bb.webp?w=1600',
        conteudo: [
            'A tempestade solar que virou manchete prometendo afetar celulares neste fim de semana é uma G1, o nível mais fraco da escala de 1 a 5 da NOAA, a agência do governo americano que prevê o clima espacial. O pico previsto cai na noite desta quinta (26) e na madrugada de sexta (27), antes do sábado.',]
    },
    {
        id: 'Alemanha vai testar',
        categoria: 'Projetos',
        titulo: 'Alemanha vai testar os 100 milhões de lasers que uma usina de fusão exige',
        resumo: 'O Ferdinand-Braun-Institut e a PTB, o equivalente alemão do Inmetro, recebem € 2,6 milhões para criar o método que aprova os diodos de cada usina e propor uma norma mundial.',
        data: '2026-11-26',
        autor: 'Redação ETE NEWS',
        // [FOTO] Troque o endereço abaixo pela URL da foto ou caminho em assets/imagens/.
        imagem: 'https://images.antihype.com.br/posts/d0bcdb/external/fusao-nuclear-laser-100-milhoes-diodos-alemanha-ab5367.webp?w=1200',
        conteudo: [
            'Uma usina de fusão nuclear a laser vai precisar de cerca de 100 milhões de barras de diodo laser, e a Alemanha começou a montar o teste que vai dizer quais delas servem. O projeto se chama ATLase e começou em 1º de outubro de 2026.'
    ]
    },
    {
        id: 'Robô humanoide',
        categoria: 'Escola',
        titulo: 'Robô humanoide da Xpeng vai custar o mesmo que um carro elétrico. Além de um projeto para escolas professor robô.',
        resumo: 'A montadora chinesa põe o IRON para treinar como vendedor nas próprias lojas no começo de 2027, promete dezenas de milhares de unidades no ano e ainda não deu o número do preço.',
        data: '2026-11-26',
        autor: 'Redação ETE NEWS',
        // [FOTO] Troque o endereço abaixo pela URL da foto ou caminho em assets/imagens/.
        imagem: 'https://images.antihype.com.br/posts/9c3738/external/xpeng-iron-robo-humanoide-preco-carro-eletrico-2027-c513f9.webp?w=1200',
        conteudo: ['O robô humanoide da Xpeng, o IRON, vai custar mais ou menos o mesmo que um carro elétrico quando chegar ao público, no segundo trimestre de 2027. A montadora chinesa já marcou produção, treino e lançamento. Só o preço ficou sem número.'
    ]
    },
    {
        id: 'The Sims 4',
        categoria: 'Games',
        titulo: 'The Sims 4 dá pacotes grátis de criadores até 14 de janeiro',
        resumo: 'O Rock & Carry, de Bostyny, abre a temporada a 0 Moola no Marketplace. A EA promete oito semanas, e a lista da Polygon soma 13 pacotes, às segundas e quintas.',
        data: '2026-11-26',
        autor: 'Redação ETE NEWS',
        // [FOTO] Troque o endereço abaixo pela URL da foto ou caminho em assets/imagens/.
        imagem: 'https://images.antihype.com.br/posts/1c53ff/external/the-sims-4-pacotes-gratis-maker-packs-natal-como-resgatar-bd7c46.webp?w=1200',
        conteudo: [
            'A EA começou nesta quinta (26) a liberar, um de cada vez, pacotes grátis do The Sims 4 feitos por criadores da comunidade, e a temporada vai de 26 de novembro a 14 de janeiro. O primeiro, Rock & Carry, já sai a 0 Moola no Marketplace, a loja que fica dentro do jogo.'
    ]
    },
];
