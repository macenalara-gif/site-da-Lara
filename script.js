const dicas = [
    "Ative o modo de suspensão automática nos computadores após 10 minutos de inatividade.",
    "Descarte pilhas, baterias e cabos antigos apenas em pontos de coleta de lixo eletrônico.",
    "Reduza a impressão de documentos: priorize assinaturas digitais e arquivos na nuvem.",
    "Antes de comprar um aparelho novo, avalie se uma troca de bateria ou memória resolve o problema.",
    "Desligue monitores e estabilizadores da tomada ao final do expediente."
];

const botao = document.getElementById("btn-dica");
const textoDica = document.getElementById("texto-dica");

let indiceAtual = 0;

botao.addEventListener("click", () => {
    textoDica.textContent = dicas[indiceAtual];
    indiceAtual = (indiceAtual + 1) % dicas.length;
});