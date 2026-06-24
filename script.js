// --- BANCO DE DADOS DE SINAIS (105 PALAVRAS) ---
const BANCO_SINAIS = [
    // --- SAUDAÇÕES (12 palavras) ---
    { palavra: "Oi", categoria: "saudações", desc: "Mão em configuração de 'O' subindo e transformando-se em 'I', movimentando levemente para o lado." },
    { palavra: "Olá", categoria: "saudações", desc: "Mão aberta, palma para frente, movendo-se lateralmente da esquerda para a direita (aceno comum)." },
    { palavra: "Obrigado", categoria: "saudações", desc: "Mão aberta encosta a ponta dos dedos na testa e se afasta para frente em um arco sutil." },
    { palavra: "Por favor / Com licença", categoria: "saudações", desc: "Mãos espalmadas juntas em frente ao peito, deslizando levemente para frente e para trás." },
    { palavra: "Bom dia", categoria: "saudações", desc: "Mão direita fechada na boca se abre para a frente (sinal de Bom) + mão direita em 'D' faz um semicírculo subindo como o Sol." },
    { palavra: "Boa tarde", categoria: "saudações", desc: "Sinal de 'Bom' + mão direita aberta estendida desce em direção ao horizonte sobre o braço esquerdo deitado." },
    { palavra: "Boa noite", categoria: "saudações", desc: "Sinal de 'Bom' + mão direita aberta passa por cima da mão esquerda, cobrindo-a, simulando o anoitecer." },
    { palavra: "Tudo bem?", categoria: "saudações", desc: "Configuração de 'Bom' saindo da boca para frente, com expressão facial de interrogação/sorriso." },
    { palavra: "Bem-vindo", categoria: "saudações", desc: "Mãos abertas com palmas voltadas para cima fazem um movimento circular trazendo em direção ao corpo." },
    { palavra: "De nada", categoria: "saudações", desc: "Mão direita abaixo do queixo balança para os lados com os dedos abertos ou polegar raspando levemente no pescoço." },
    { palavra: "Desculpa", categoria: "saudações", desc: "Mão direita em configuração da letra 'Y' encosta o polegar no queixo com expressão facial de arrependimento." },
    { palavra: "Tchau", categoria: "saudações", desc: "Mão direita aberta levantada na altura do ombro, dobrando os dedos para baixo repetidamente." },

    // --- FAMÍLIA (13 palavras) ---
    { palavra: "Pai", categoria: "família", desc: "Sinal de homem (passar o polegar e indicador no queixo imitando barba) seguido de beijar as costas da mão direita." },
    { palavra: "Mãe", categoria: "família", desc: "Sinal de mulher (passar o polegar na lateral do rosto) seguido de beijar as costas da mão direita." },
    { palavra: "Filho", categoria: "família", desc: "Mão direita encosta no peito e se fecha puxando para frente, como se estivesse segurando algo próximo ao abdômen." },
    { palavra: "Irmão", categoria: "família", desc: "As duas mãos em configuração de 'D' com os indicadores se tocando e raspando lateralmente na altura da cintura." },
    { palavra: "Avô", categoria: "família", desc: "Sinal de homem (barba no queixo) + mãos fechadas simulando tremer como se segurassem uma bengala velha." },
    { palavra: "Avó", categoria: "família", desc: "Sinal de mulher (passar o polegar no rosto) + mãos fechadas simulando tremer como uma bengala velha." },
    { palavra: "Tio", categoria: "família", desc: "Mão direita em configuração da letra 'C' bate levemente duas vezes na lateral da testa." },
    { palavra: "Primo", categoria: "família", desc: "As duas mãos em configuração da letra 'D' apontando para baixo balançam alternadamente na altura da cintura." },
    { palavra: "Sobrinho", categoria: "família", desc: "Mão direita em configuração da letra 'D' bate levemente duas vezes na lateral do peito." },
    { palavra: "Casado", categoria: "família", desc: "Mão direita espalmada desce sobre a palma da mão esquerda, imitando a união de alianças." },
    { palavra: "Namorado", categoria: "família", desc: "Dedos médios das duas mãos se dobram levemente para frente e balançam um em direção ao outro na altura do peito." },
    { palavra: "Amigo", categoria: "família", desc: "Mão direita espalmada bate de leve duas vezes com a palma no lado esquerdo do peito (coração)." },
    { palavra: "Bebê", categoria: "família", desc: "Os dois braços dobrados em frente ao corpo se movem lado a lado simulando o ato de ninar uma criança." },

    // --- VERBOS (14 palavras) ---
    { palavra: "Estudar", categoria: "verbos", desc: "Bater a palma da mão direita repetidamente sobre a palma da mão esquerda aberta voltada para cima." },
    { palavra: "Aprender", categoria: "verbos", desc: "Mão direita em formato de garra/concha fecha na testa, simulando capturar o conhecimento para a mente." },
    { palavra: "Ir", categoria: "verbos", desc: "Mão direita com dedos indicador e médio apontados para frente movem-se para frente com um pulso rápido." },
    { palavra: "Trabalhar", categoria: "verbos", desc: "As duas mãos em formato da letra 'L' se movem alternadamente para frente e para trás na horizontal." },
    { palavra: "Querer", categoria: "verbos", desc: "As duas mãos abertas em formato de garra viradas para cima puxam o ar em direção ao próprio corpo." },
    { palavra: "Gostar", categoria: "verbos", desc: "Mão direita aberta passa em movimentos circulares sobre o peito com expressão de satisfação." },
    { palavra: "Saber", categoria: "verbos", desc: "Os dedos da mão direita batem levemente na lateral da testa por duas vezes consecutivas." },
    { palavra: "Esquecer", categoria: "verbos", desc: "A palma da mão direita passa em frente à testa da esquerda para a direita, como se apagasse algo." },
    { palavra: "Falar", categoria: "verbos", desc: "Mão em configuração da letra 'P' gira perto da boca ou os dedos da mão direita abrem e fecham perto dos lábios." },
    { palavra: "Comer", categoria: "verbos", desc: "Mão direita com as pontas dos dedos unidas bate suavemente nos lábios por duas vezes." },
    { palavra: "Beber", categoria: "verbos", desc: "Mão direita fechada simulando segurar um copo se inclina em direção à boca aberta." },
    { palavra: "Dormir", categoria: "verbos", desc: "Mão aberta passa em frente ao rosto se fechando enquanto os olhos se fecham e a cabeça inclina." },
    { palavra: "Brincar", categoria: "verbos", desc: "As duas mãos em formato de 'Y' giram soltas alternadamente em frente ao peito." },
    { palavra: "Ajudar", categoria: "verbos", desc: "Mão esquerda aberta de lado serve de apoio para a mão direita em formato de 'L' que empurra para a frente." },

    // --- TEMPO (13 palavras) ---
    { palavra: "Hoje", categoria: "tempo", desc: "As duas mãos em formato de 'Y' com as palmas viradas para cima, descendo simultaneamente de forma firme." },
    { palavra: "Amanhã", categoria: "tempo", desc: "Dedo médio da mão direita bate na têmpora lateral da cabeça e gira para a frente." },
    { palavra: "Ontem", categoria: "tempo", desc: "Mão direita em 'L' com o indicador apontando para trás faz um pequeno arco passando perto da bochecha." },
    { palavra: "Ano", categoria: "tempo", desc: "Mão direita fechada em soco orbita uma vez ao redor da mão esquerda fechada e repousa sobre ela." },
    { palavra: "Mês", categoria: "tempo", desc: "Indicador esquerdo estendido verticalmente; indicador direito em '1' raspa descendo pelas costas do esquerdo." },
    { palavra: "Semana", categoria: "tempo", desc: "Mão direita em configuração do número '7' desliza horizontalmente da esquerda para a direita." },
    { palavra: "Hora", categoria: "tempo", desc: "Indicador direito toca o pulso esquerdo por cima, simulando apontar para a posição de um relógio." },
    { palavra: "Passado", categoria: "tempo", desc: "Mão direita espalmada é jogada para trás por cima do próprio ombro." },
    { palavra: "Futuro", categoria: "tempo", desc: "Mão direita aberta na lateral do rosto se move para a frente em linha reta e firme." },
    { palavra: "Agora", categoria: "tempo", desc: "As duas mãos abertas com palmas para cima descem juntas uma única vez de forma seca na altura da cintura." },
    { palavra: "Sempre", categoria: "tempo", desc: "Mão direita em '1' faz círculos contínuos no ar avançando levemente para a frente." },
    { palavra: "Nunca", categoria: "tempo", desc: "Mão direita aberta faz um movimento em formato de 'Z' cortando o ar de forma firme verticalmente." },
    { palavra: "Cedo", categoria: "tempo", desc: "Mão direita fechada perto da bochecha abre os dedos rapidamente imitando o nascer de um dia." },

    // --- LUGARES (13 palavras) ---
    { palavra: "Casa", categoria: "lugares", desc: "As duas mãos abertas se unem pelas pontas dos dedos formando o formato geométrico de um telhado triangular." },
    { palavra: "Escola", categoria: "lugares", desc: "Sinal de 'Casa' feito primeiro, seguido do sinal de 'Estudar' (bater as palmas)." },
    { palavra: "Hospital", categoria: "lugares", desc: "Dedo indicador e médio da mão direita desenham uma pequena cruz (+) no lado esquerdo do peito ou braço." },
    { palavra: "Supermercado", categoria: "lugares", desc: "As duas mãos fechadas simulam segurar e empurrar o carrinho de compras para frente e para trás." },
    { palavra: "Igreja", categoria: "lugares", desc: "Sinal de 'Casa' feito primeiro, seguido da letra 'I' da mão direita batendo no peito." },
    { palavra: "Trabalho", categoria: "lugares", desc: "Sinal do verbo 'Trabalhar' repetido com ênfase no espaço fixo à frente." },
    { palavra: "Banheiro", categoria: "lugares", desc: "Mão direita em configuração da letra 'I' bate suavemente na lateral da coxa ou cintura." },
    { palavra: "Cidade", categoria: "lugares", desc: "As pontas dos dedos das duas mãos se tocam de lado repetidamente imitando várias casinhas." },
    { palavra: "País", categoria: "lugares", desc: "Mão esquerda aberta em punho; a mão direita em 'P' faz um círculo ao redor dela e pousa no topo." },
    { palavra: "Praia", categoria: "lugares", desc: "Mão aberta balança perto do pescoço (sinal de calor) + dedos simulam ondas quebrando na horizontal." },
    { palavra: "Banco", categoria: "lugares", desc: "Mão direita em configuração da letra 'B' bate de lado contra a palma da mão esquerda aberta." },
    { palavra: "Restaurante", categoria: "lugares", desc: "Mão direita em configuração da letra 'R' passa alternadamente nos dois cantos da boca." },
    { palavra: "Parque", categoria: "lugares", desc: "Mãos abertas sobem alternadamente imitando o crescimento de árvores com folhagens balançando." },

    // --- SENTIMENTOS (13 palavras) ---
    { palavra: "Tristeza / Triste", categoria: "sentimentos", desc: "Mão aberta em garra passa lentamente descendo em frente ao rosto, acompanhada de uma expressão facial cabisbaixa." },
    { palavra: "Raiva / Bravo", categoria: "sentimentos", desc: "Mão direita em formato de garra arranha o ar na altura do peito com expressão facial tensa e dentes cerrados." },
    { palavra: "Medo", categoria: "sentimentos", desc: "Mão aberta em cima do peito abre e fecha os dedos快速, simulando o batimento acelerado do coração." },
    { palavra: "Amor", categoria: "sentimentos", desc: "As duas mãos abertas se cruzam fechadas sobre o peito (coração) com uma expressão terna." },
    { palavra: "Alegria / Feliz", categoria: "sentimentos", desc: "As duas mãos em configuração da letra 'F' batem alternadamente no peito subindo com sorriso no rosto." },
    { palavra: "Saudade", categoria: "sentimentos", desc: "Mão direita fechada faz movimentos circulares apertando o peito sobre a região do coração." },
    { palavra: "Vergonha", categoria: "sentimentos", desc: "As costas dos dedos da mão direita passam na bochecha, virando o rosto levemente para o lado oposto." },
    { palavra: "Preocupado", categoria: "sentimentos", desc: "As duas mãos em formato de 'C' circulam alternadamente ao redor dos olhos sem tocá-los." },
    { palavra: "Calmo", categoria: "sentimentos", desc: "As duas mãos espalmadas descem lentamente paralelas na horizontal à frente do corpo." },
    { palavra: "Orgulho", categoria: "sentimentos", desc: "O polegar da mão direita sobe arrastando verticalmente pelo centro do peito com a postura ereta." },
    { palavra: "Ciúmes", categoria: "sentimentos", desc: "Dedo indicador direito morde a lateral interna do próprio dedo indicador esquerdo dobrado." },
    { palavra: "Inveja", categoria: "sentimentos", desc: "O indicador direito morde de leve a ponta ou lateral do próprio dedo indicador dobrado perto da boca." },
    { palavra: "Ansiedade", categoria: "sentimentos", desc: "Mãos abertas em garra se movem em círculos rápidos e desencontrados perto do estômago/peito." },

    // --- NATUREZA (14 palavras) ---
    { palavra: "Água", categoria: "natureza", desc: "Mão direita em configuração da letra 'L' com o indicador batendo levemente na lateral do queixo." },
    { palavra: "Sol", categoria: "natureza", desc: "Mão direita fechada acima da cabeça se abre simulando raios de sol brilhando para baixo." },
    { palavra: "Chuva", categoria: "natureza", desc: "As duas mãos abertas acima, descendo verticalmente com os dedos balançando de cima para baixo." },
    { palavra: "Cachorro", categoria: "natureza", desc: "Mão direita simula estalar os dedos ou bater levemente na lateral da perna chamando um cão." },
    { palavra: "Gato", categoria: "natureza", desc: "Dedos polegar e indicador puxam para os lados a partir do buço, imitando os bigodes de um gato." },
    { palavra: "Árvore", categoria: "natureza", desc: "Cotovelo direito apoiado na mão esquerda; a mão direita aberta espalmada balança os dedos imitando folhas." },
    { palavra: "Flor", categoria: "natureza", desc: "Mão direita unida pelas pontas dos dedos passa embaixo do nariz simulando cheirar o perfume de uma flor." },
    { palavra: "Vento", categoria: "natureza", desc: "As duas mãos abertas balançam juntas de um lado para o outro na horizontal em frente ao rosto." },
    { palavra: "Fogo", categoria: "natureza", desc: "Mãos abertas na altura da cintura sobem alternadamente mexendo os dedos imitando chamas subindo." },
    { palavra: "Terra", categoria: "natureza", desc: "Pontas dos dedos polegar e indicador das duas mãos se esfregam simulando a textura de areia ou pó." },
    { palavra: "Mar", categoria: "natureza", desc: "Sinal de 'Água' primeiro, seguido pelas duas mãos abertas desenhando grandes ondas contínuas na horizontal." },
    { palavra: "Lua", categoria: "natureza", desc: "Mão direita em formato de 'C' contorna a lateral do olho e sobe simulando o arco de uma lua crescent." },
    { palavra: "Estrela", categoria: "natureza", desc: "Dedos indicadores apontam para cima alternadamente abrindo e fechando rápido imitando o piscar do brilho." },
    { palavra: "Rio", categoria: "natureza", desc: "Sinal de 'Água' primeiro, seguido pelas mãos abertas em paralelo serpenteando para frente." },

    // --- ALIMENTOS & BEBIDAS (15 palavras) ---
    { palavra: "Arroz", categoria: "alimentos", desc: "Mão esquerda em concha; mão direita simula salpicar grãos jogando os dedos para baixo sobre a esquerda." },
    { palavra: "Feijão", categoria: "alimentos", desc: "Mão esquerda fechada em apoio; o indicador direito bate em cima simulando catar grãos de feijão." },
    { palavra: "Pão", categoria: "alimentos", desc: "As duas mãos fechadas juntas se abrem para os lados, simulando o ato de rasgar ou partir um pão." },
    { palavra: "Café", categoria: "alimentos", desc: "Mão direita em configuração de 'F' faz pequenos movimentos circulares ao lado da boca." },
    { palavra: "Leite", categoria: "alimentos", desc: "Mão direita abre e fecha o punho verticalmente em frente ao corpo, simulando o ato de ordenhar." },
    { palavra: "Carne", categoria: "alimentos", desc: "Mão direita em pinça pinça a pele gordinha das costas da mão esquerda entre o polegar e indicador." },
    { palavra: "Frango", categoria: "alimentos", desc: "Mão direita em formato de garras imita o bico de uma galinha bicando na palma da mão esquerda aberta." },
    { palavra: "Peixe", categoria: "alimentos", desc: "Mão direita espalmada horizontalmente serpenteia para frente simulando o nado de um peixe." },
    { palavra: "Suco", categoria: "alimentos", desc: "Mão direita em configuração da letra 'S' faz movimento circular perto da lateral da boca." },
    { palavra: "Fruta", categoria: "alimentos", desc: "Mão direita fechada gira suavemente na lateral da bochecha com expressão de sabor gostoso." },
    { palavra: "Maçã", categoria: "alimentos", desc: "Mão direita em punho fechado morde o nós do dedo indicador imitando morder uma maçã firme." },
    { palavra: "Banana", categoria: "alimentos", desc: "Indicador esquerdo estendido aponta para cima; a mão direita simula puxar a casca dele para baixo." },
    { palavra: "Salada", categoria: "alimentos", desc: "As duas mãos abertas em garra se cruzam girando repetidamente simulando misturar folhas em uma tigela." },
    { palavra: "Doce / Açúcar", categoria: "alimentos", desc: "Pontas dos dedos indicador e médio da mão direita passam limpando suavemente os lábios na horizontal." },
    { palavra: "Bolo", categoria: "alimentos", desc: "Mão esquerda aberta voltada para baixo serve de base; a mão direita em garra faz uma cúpula crescendo sobre ela." }
];

// --- INICIALIZAÇÃO DO DICIONÁRIO ---
window.addEventListener('DOMContentLoaded', () => {
    const containerDicionario = document.getElementById('container-dicionario');
    
    // Inicializa a exibição de todos os sinais se o container existir na página atual
    if (containerDicionario) {
        renderizarDicionario(BANCO_SINAIS);
    }
});

// --- FUNÇÃO PARA DESENHAR OS CARDS NA TELA ---
function renderizarDicionario(lista) {
    const container = document.getElementById('container-dicionario');
    if (!container) return; // Segurança caso o script rode em páginas sem esse container
    
    container.innerHTML = "";

    // Caso a pesquisa ou filtro não retorne nada
    if (lista.length === 0) {
        container.innerHTML = `
            <p style="grid-column: 1/-1; text-align:center; color: var(--text-secondary); font-weight: bold; padding: 40px;">
                Nenhum sinal encontrado para esta categoria ou palavra.
            </p>
        `;
        return;
    }

    // Criando os cards dinamicamente com Template Literals
    lista.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card-libras';
        card.innerHTML = `
            <span class="badge-cat">${item.categoria}</span> 
            <h3>${item.palavra}</h3> 
            <p><strong>Como fazer o sinal:</strong> ${item.desc}</p>
        `;
        container.appendChild(card);
    });
}

// --- FUNÇÃO DA BARRA DE BUSCA (INPUT EM TEMPO REAL) ---
function filtrarSinais() {
    const inputBusca = document.getElementById('input-busca');
    if (!inputBusca) return;

    const textoBusca = inputBusca.value.toLowerCase().trim();
    
    // Filtra removendo acentos e traços para uma busca mais precisa
    const resultado = BANCO_SINAIS.filter(item => {
        const palavraNorm = item.palavra.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const buscaNorm = textoBusca.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        return palavraNorm.includes(buscaNorm);
    });

    renderizarDicionario(resultado);

    // Reseta visualmente a seleção dos botões de categoria, voltando para o botão "Todos"
    document.querySelectorAll('.btn-filter').forEach(btn => btn.classList.remove('active'));
    const btnTodos = document.getElementById('btn-cat-todos');
    if (btnTodos) btnTodos.classList.add('active');
}

// --- FUNÇÃO DE SELEÇÃO POR BOTÕES DE CATEGORIA ---
function filtrarCategoria(cat) {
    // Remove a classe 'active' de todos os botões antes de aplicar ao correto
    document.querySelectorAll('.btn-filter').forEach(btn => btn.classList.remove('active'));
    
    // Ativa visualmente o botão clicado usando o ID dinâmico estruturado no HTML
    const btnAtivo = document.getElementById(`btn-cat-${cat}`);
    if (btnAtivo) btnAtivo.classList.add('active');

    // Limpa o texto da barra de busca para não conflitar com o filtro de categoria
    const inputBusca = document.getElementById('input-busca');
    if (inputBusca) inputBusca.value = "";

    // Aplica o filtro de dados do array
    if (cat === 'todos') {
        renderizarDicionario(BANCO_SINAIS);
    } else {
        const filtrados = BANCO_SINAIS.filter(item => item.categoria === cat);
        renderizarDicionario(filtrados);
    }
}