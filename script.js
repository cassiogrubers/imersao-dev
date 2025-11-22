let cardContainer = document.querySelector(".card-container");
let dados = [];
const inputBusca = document.querySelector("header div input");

async function carregarDados() {
    try {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
    } catch (error) {
        console.error("Erro ao carregar dados:", error);
    }
}

function filtrarDados(termoBusca) {
    if (!termoBusca) {
        return [];
    }
    termoBusca = termoBusca.toLowerCase();
    return dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );
}

function renderizarCards(cardsParaRenderizar) {
    cardContainer.innerHTML = "";
    for (let dado of cardsParaRenderizar) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = 
        `<h2>${dado.nome}</h2>
        <p>${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>`;
        cardContainer.appendChild(article);
    }
}

async function iniciarBusca() {
    if (dados.length === 0) {
        await carregarDados();
    }
    const termoBusca = inputBusca.value;
    const dadosFiltrados = filtrarDados(termoBusca);
    renderizarCards(dadosFiltrados);
}

// Adiciona um listener para a tecla "Enter" no campo de busca
inputBusca.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        iniciarBusca();
    }
});

// Carrega os dados iniciais ao carregar a página
carregarDados();


