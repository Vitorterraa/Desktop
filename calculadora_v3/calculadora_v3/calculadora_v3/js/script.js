const visor = document.getElementById('display');
const botoesNumeros = document.querySelectorAll('[data-number]');
const botoesOperadores = document.querySelectorAll('.calculator__key--operator');
const botaoLimpar = document.querySelector('[data-action="clear"]');
const botaoIgual = document.querySelector('[data-action="calculate"]');
const botaoDecimal = document.querySelector('[data-action="decimal"]');
const botaoPorcentagem = document.querySelector('[data-action="percentage"]');
const botaoSqrt = document.querySelector('[data-action="sqrt"]');
const botaoPower = document.querySelector('[data-action="power"]');
const relogio = document.getElementById('real-time-clock');

let numeroAtual = "0";
let numeroAnterior = "";
let operador = null;

// --- NÚMEROS ---
botoesNumeros.forEach(botao => {
  botao.addEventListener('click', () => {
    const numero = botao.getAttribute('data-number');

    if (numeroAtual === "0" || numeroAtual === "Erro") {
      numeroAtual = numero;
    } else {
      numeroAtual += numero;
    }
    visor.textContent = numeroAtual;
  });
});

// --- OPERADORES ---
botoesOperadores.forEach(botao => {
  botao.addEventListener('click', () => {
    if (numeroAtual === "") return; // não faz nada se não tiver número

    if (numeroAnterior !== "") {
      calcular();
    }

    operador = botao.dataset.action;
    numeroAnterior = numeroAtual;
    numeroAtual = "";
  });
});

// --- DECIMAL ---
botaoDecimal.addEventListener('click', () => {
  if (!numeroAtual.includes(".")) {
    numeroAtual += ".";
    visor.textContent = numeroAtual;
  }
});

// --- PORCENTAGEM ---
botaoPorcentagem.addEventListener('click', () => {
  numeroAtual = (parseFloat(numeroAtual) / 100).toString();
  visor.textContent = numeroAtual;
});

// --- RAIZ QUADRADA ---
botaoSqrt.addEventListener('click', () => {
  numeroAtual = Math.sqrt(parseFloat(numeroAtual)).toString();
  visor.textContent = numeroAtual;
});

// --- POTÊNCIA ---
botaoPower.addEventListener('click', () => {
  numeroAtual = Math.pow(parseFloat(numeroAtual), 2).toString();
  visor.textContent = numeroAtual;
});

// --- IGUAL ---
botaoIgual.addEventListener('click', () => {
  calcular();
  operador = null;
});

// --- FUNÇÃO CALCULAR ---
function calcular() {
  let resultado;
  const anterior = parseFloat(numeroAnterior);
  const atual = parseFloat(numeroAtual);

  if (isNaN(anterior) || isNaN(atual)) return;

  switch (operador) {
    case "add":
      resultado = anterior + atual;
      break;
    case "subtract":
      resultado = anterior - atual;
      break;
    case "multiply":
      resultado = anterior * atual;
      break;
    case "divide":
      resultado = atual !== 0 ? anterior / atual : "Erro";
      break;
    default:
      return;
  }

  numeroAtual = resultado.toString();
  visor.textContent = numeroAtual;
  numeroAnterior = "";
}

// --- LIMPAR ---
botaoLimpar.addEventListener('click', () => {
  numeroAtual = "0";
  numeroAnterior = "";
  operador = null;
  visor.textContent = "0";
});

// --- RELÓGIO ---
function atualizarRelogio() {
  const agora = new Date();
  const horas = String(agora.getHours()).padStart(2, '0');
  const minutos = String(agora.getMinutes()).padStart(2, '0');
  const segundos = String(agora.getSeconds()).padStart(2, '0');
  relogio.textContent = `${horas}:${minutos}:${segundos}`;
}
atualizarRelogio();
setInterval(atualizarRelogio, 1000);
