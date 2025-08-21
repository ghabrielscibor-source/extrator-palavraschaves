import { PALAVRAS_RUINS } from "./palavrasRuins.js";

// Definir um mapeamento de palavras semelhantes para agrupá-las
const GRUPO_PALAVRAS = {
    "aluno": ["aluna", "alunos", "alunas"],
    // Adicione mais palavras e suas variações aqui
};

// Função para agrupar palavras semelhantes
function agruparPalavrasSimilares(palavras) {
    return palavras.map(palavra => {
        for (let chave in GRUPO_PALAVRAS) {
            if (GRUPO_PALAVRAS[chave].includes(palavra)) {
                return chave; // Retorna a palavra "base"
            }
        }
        return palavra;
    });
}

const botaoMostraPalavras = document.querySelector('#botao-palavrachave');

botaoMostraPalavras.addEventListener('click', mostraPalavrasChave);

function mostraPalavrasChave() {
    const texto = document.querySelector('#entrada-de-texto').value;
    const campoResultado = document.querySelector('#resultado-palavrachave');
    const palavrasChave = processaTexto(texto);

    campoResultado.textContent = palavrasChave.join(", ");
}

function processaTexto(texto) {
    let palavras = texto.split(/\P{L}+/u);

    // Converter todas as palavras para minúsculas
    for (let i in palavras) {
        palavras[i] = palavras[i].toLowerCase();
    }

    // Agrupar palavras semelhantes
    palavras = agruparPalavrasSimilares(palavras);

    // Filtrar palavras ruins
    palavras = tiraPalavrasRuins(palavras);

    // Contar as frequências
    const frequencias = contaFrequencias(palavras);

    // Ordenar as palavras por frequência
    let ordenadas = Object.keys(frequencias).sort(ordenaPalavra);

    // Separar as palavras em dois grupos: frequentes e menos frequentes
    const palavrasFrequentes = ordenadas.slice(0, 5); // 5 mais frequentes
    const palavrasMenosFrequentes = ordenadas.slice(-5); // 5 menos frequentes

    return [...palavrasFrequentes, "Menos frequentes:", ...palavrasMenosFrequentes];
}

function contaFrequencias(palavras) {
    let frequencias = {};
    for (let i of palavras) {
        frequencias[i] = (frequencias[i] || 0) + 1;
    }
    return frequencias;
}

function tiraPalavrasRuins(palavras) {
    const palavrasBoas = [];
    for (let palavra of palavras) {
        if (!PALAVRAS_RUINS.has(palavra) && palavra.length > 2) {
            palavrasBoas.push(palavra);
        }
    }
    return palavrasBoas;
}

function ordenaPalavra(p1, p2) {
    return contaFrequencias(palavras)[p2] - contaFrequencias(palavras)[p1];
}
