let cont = 10;
let numeroSecreto = Math.round(Math.random() * 101);
let numEscolhidos = [];
const mensagem = document.getElementById("mensagem");
const mostrar = document.getElementById("apresentarTentativas");
const quemEuSOu = document.getElementById("quemEuSou");
const numerosInseridos = document.getElementById("numerosInseridos");
const botaoJogarNovamente = document.querySelector("#jogarNovamente");

let frasesBaixo = [
  "Quase… mas não",
  "Esse aí foi com o cérebro desligado né",
  "XP insuficiente.",
  "Nem chegou perto",
  "Número tímido",
  "Quase acertou… só faltou subir mais",
  "Isso foi um erro ou foi de propósito?",
  "Tá com medo de ganhar?",
  "Confiança zero nesse chute hein",
  "Chute fraco, tenta de novo",
  "Isso aí foi com preguiça",
  "Tá economizando número",
  "Dá pra melhorar (e muito)",
  "Isso foi um chute ou um pedido de ajuda?",
  "Se errar mais que isso já é talento",
  "Tá jogando ou só participando?",
  "Tem gente que gosta de voar baixo, mas você se superou!",
  "O fundo do poço tá lá em cima já.",
  "Daqui a pouco vai ter número negativo.",
  "Mais baixo que isso só a temperatura do polo norte.",
];
let frasesAlto = [
  "Passou demais!",
  "Calma, chefia",
  "Overpower!",
  "Muito além!",
  "Se era pra errar, conseguiu",
  "Nem o acaso te ajudou",
  "Exagerou bonito.",
  "Modo hard ativado",
  "Tá viajando",
  "Saiu da órbita",
  "Número gigante",
  "Menos, campeão.",
  "Calma lá, emoção demais",
  "Respira antes de chutar",
  "Quis ganhar no susto",
  "Exagerou bonito agora",
  "Subiu sem freio",
  "Menos emoção, mais precisão",
  "Foi longe… longe mesmo",
  "Foi pra lua e esqueceu de voltar?",
  "É entre 0 e 100 não entre 0 e mil",
];
let fraseAcertou = [
  "Acertou",
  "Crítico!",
  "Lendário!",
  "Na mosca!",
  "Hack ativado",
  "Brabo!",
  "Master!",
  "Acertou… nem sei como",
  "Nem você acreditou",
  "Acertou sem querer, confessa",
  "Milagre aconteceu",
  "Finalmente",
  "Jogada de mestre!",
  "Agora sim, respeito",
  "Carregou o time!",
  "Esse sabe!",
  "Olha ele(a)!",
];
let fimContador = [
  "Últimas tentativas… agora o desespero vem",
  "Agora é tudo ou nada… e pelo histórico, é mais nada",
  "as chances estão acabando… confia (eu não confio)",
  "Entramos na fase do pânico",
  "Últimas rodadas… já pode começar a culpar o jogo",
  "Agora é na fé, porque na lógica não deu certo até agora",
  "Respira… ou não, tanto faz",
  "Agora já era pra ter acertado né… só dizendo",
  "Tá chegando no fim e nada ainda",
  "Momento decisivo… ou vexame histórico",
  "Última curva… e você derrapando",
  "Se errar, já pode fingir que foi estratégia",
  "Última chance… não estraga tudo agora",
  "AGORA OU NUNCA",
  "Sem pressão… só sua dignidade em jogo",
  "Esse é o chute que define sua carreira",
  "Última chance… e eu já perdi a fé",
  "Agora vai… (ou não vai nada)",
  "Momento final… prepara a desculpa",
  "Parabéns… conseguiu errar até o final",
  "Incrível… consistência no erro",
];
let fimJogo = [
  "Fim de jogo… obrigado por nada",
  "Ranking atualizado: último lugar garantido",
  "Histórico salvo: só derrota",
  "Missão falhada com sucesso",
];

function getRandomValue(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function lowkick() {
  return getRandomValue(frasesBaixo);
}
function highkick() {
  return getRandomValue(frasesAlto);
}
function acertou() {
  return getRandomValue(fraseAcertou);
}
function theEnd() {
  return getRandomValue(fimJogo);
}
function contador() {
  return getRandomValue(fimContador);
}

function jogar(e) {
  e.preventDefault(); //evitar que a pagina carregue
  const form = e.target;
  const chute = Number.parseInt(form.elements["tentativa"].value);

  numEscolhidos.push(chute);
  numerosInseridos.innerText = numEscolhidos.join(", ");

  if (chute < numeroSecreto) {
    mensagem.innerText = lowkick();
  } else if (chute > numeroSecreto) {
    mensagem.innerText = highkick();
  } else if (chute == numeroSecreto) {
    mensagem.innerText = acertou();

    form.style.display = "none";
    botaoJogarNovamente.hidden = false;
    const imagemVitoria = document.getElementById("vitoria");
    imagemVitoria.style.display = "block";

    return;
  }

  cont--;
  if (cont == 4) {
    mostrar.innerText = " ==== Voce tem 4 tentativas ==== ";
    mensagem.innerText = contador();
  } else if (cont == 3) {
    mostrar.innerText = " ==== Voce tem 3 tentativas ==== ";
    mensagem.innerText = contador();
  } else if (cont == 2) {
    mostrar.innerText = " ==== Voce tem 2 tentativas ==== ";
    mensagem.innerText = contador();
  } else if (cont == 1) {
    mostrar.innerText = " ==== Última Chance ==== ";
    mensagem.innerText = contador();
  } else if (cont == 0) {
    mostrar.innerText = " ==== Game Over ==== ";
    mensagem.innerText = theEnd();
    quemEuSOu.innerText = "Eu sou " + numeroSecreto;
  }
}

function jogarNovamente() {
  window.location.reload();
}
