const conselhos = [
    "Você é o cara!",
    "Existe pão de queijo nesse mundo!",
    "Todo dia é uma nova oportunidade de fazer valer.",
    "Também tem feijoada!!!!!"
];

const conselhoTexto = document.getElementById('conselhoTexto');
const novoConselhoBtn = document.getElementById('novoConselhoBtn');

function gerarConselho() {
    //Bug intencional vvvvvvvv
    const indice = Math.floor(Math.random() * (conselhos.length + 1));
    conselhoTexto.textContent = conselhos[indice];
}

novoConselhoBtn.addEventListener('click', gerarConselho);