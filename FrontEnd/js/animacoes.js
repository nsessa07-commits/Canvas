const telaAnimacao = document.getElementById('telaAnimacao');
const ctxAnimacao = telaAnimacao.getContext('2d');
const btnAnimacao = document.getElementById('btnAnimacao');
const btnReiniciar = document.getElementById('btnReiniciar');
const inputVelocidade = document.getElementById('velocidade');
const valorVelocidade = document.getElementById('valorVelocidade');
const prefereMovimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let larguraTela = 0;
let alturaTela = 0;
let tempo = 0;
let ultimoFotograma = 0;
let pedidoFotograma = null;
let emExecucao = !prefereMovimentoReduzido;
let velocidade = Number(inputVelocidade.value);

function ajustarTela() {
  const caixa = telaAnimacao.getBoundingClientRect();
  const escala = Math.min(window.devicePixelRatio || 1, 2);

  larguraTela = caixa.width;
  alturaTela = caixa.height;
  telaAnimacao.width = Math.round(larguraTela * escala);
  telaAnimacao.height = Math.round(alturaTela * escala);
  ctxAnimacao.setTransform(escala, 0, 0, escala, 0, 0);
  desenhar();
}

function desenhar() {
  ctxAnimacao.clearRect(0, 0, larguraTela, alturaTela);

  ctxAnimacao.fillStyle = '#fff';
  ctxAnimacao.fillRect(0, 0, larguraTela, alturaTela);

  ctxAnimacao.strokeStyle = '#f2eee8';
  ctxAnimacao.lineWidth = 1;
  for (let x = 24; x < larguraTela; x += 40) {
    ctxAnimacao.beginPath();
    ctxAnimacao.moveTo(x, 0);
    ctxAnimacao.lineTo(x, alturaTela);
    ctxAnimacao.stroke();
  }
  for (let y = 20; y < alturaTela; y += 40) {
    ctxAnimacao.beginPath();
    ctxAnimacao.moveTo(0, y);
    ctxAnimacao.lineTo(larguraTela, y);
    ctxAnimacao.stroke();
  }

  desenharOrbita(larguraTela * 0.66, alturaTela * 0.46);
  desenharQuadrado(larguraTela * 0.22, alturaTela * 0.3);
  desenharBola(larguraTela * 0.5, alturaTela * 0.78);
}

function desenharOrbita(centroX, centroY) {
  const raioX = Math.min(larguraTela * 0.2, 170);
  const raioY = Math.min(alturaTela * 0.23, 90);

  ctxAnimacao.save();
  ctxAnimacao.strokeStyle = '#e4ddd0';
  ctxAnimacao.lineWidth = 2;
  ctxAnimacao.beginPath();
  ctxAnimacao.ellipse(centroX, centroY, raioX, raioY, -0.12, 0, Math.PI * 2);
  ctxAnimacao.stroke();

  const gradiente = ctxAnimacao.createRadialGradient(
    centroX - 10, centroY - 12, 2, centroX, centroY, 34
  );
  gradiente.addColorStop(0, '#ffd28a');
  gradiente.addColorStop(1, '#ff9b54');
  ctxAnimacao.fillStyle = gradiente;
  ctxAnimacao.beginPath();
  ctxAnimacao.arc(centroX, centroY, 34, 0, Math.PI * 2);
  ctxAnimacao.fill();

  const corpos = [
    { raio: 11, distancia: 1, fase: tempo },
    { raio: 8, distancia: 0.7, fase: -tempo * 1.35 + 2.1 },
    { raio: 6, distancia: 0.48, fase: tempo * 1.8 + 4.2 }
  ];

  corpos.forEach((corpo, indice) => {
    const angulo = corpo.fase;
    const x = centroX + Math.cos(angulo) * raioX * corpo.distancia;
    const y = centroY + Math.sin(angulo) * raioY * corpo.distancia;
    ctxAnimacao.fillStyle = ['#ff6b6b', '#7567d8', '#52b8a5'][indice];
    ctxAnimacao.beginPath();
    ctxAnimacao.arc(x, y, corpo.raio, 0, Math.PI * 2);
    ctxAnimacao.fill();
  });
  ctxAnimacao.restore();
}

function desenharQuadrado(centroX, centroY) {
  const tamanho = Math.min(alturaTela * 0.14, 54);

  ctxAnimacao.save();
  ctxAnimacao.translate(centroX, centroY);
  ctxAnimacao.rotate(tempo * 0.9);
  ctxAnimacao.fillStyle = '#7567d8';
  ctxAnimacao.beginPath();
  ctxAnimacao.roundRect(-tamanho / 2, -tamanho / 2, tamanho, tamanho, 10);
  ctxAnimacao.fill();
  ctxAnimacao.restore();
}

function desenharBola(centroX, linhaBase) {
  const margem = 38;
  const alcance = Math.max(0, larguraTela / 2 - margem);
  const fase = tempo * 1.15;
  const x = centroX + Math.sin(fase) * alcance;
  const salto = Math.abs(Math.sin(fase * 2.1)) * Math.min(alturaTela * 0.16, 62);
  const y = linhaBase - salto;
  const raio = 18;

  ctxAnimacao.fillStyle = 'rgba(43, 38, 34, 0.1)';
  ctxAnimacao.beginPath();
  ctxAnimacao.ellipse(x, linhaBase + 4, raio + salto * 0.08, 5, 0, 0, Math.PI * 2);
  ctxAnimacao.fill();

  const gradiente = ctxAnimacao.createRadialGradient(x - 7, y - 8, 2, x, y, raio);
  gradiente.addColorStop(0, '#ffaaa0');
  gradiente.addColorStop(1, '#ff6b6b');
  ctxAnimacao.fillStyle = gradiente;
  ctxAnimacao.beginPath();
  ctxAnimacao.arc(x, y, raio, 0, Math.PI * 2);
  ctxAnimacao.fill();
}

function atualizarBotao() {
  btnAnimacao.textContent = emExecucao ? 'Pausar animação' : 'Reproduzir animação';
  btnAnimacao.setAttribute('aria-pressed', String(emExecucao));
}

function animar(fotograma) {
  if (!emExecucao) return;

  if (ultimoFotograma !== 0) {
    tempo += Math.min((fotograma - ultimoFotograma) / 1000, 0.05) * velocidade;
  }
  ultimoFotograma = fotograma;
  desenhar();
  pedidoFotograma = window.requestAnimationFrame(animar);
}

function reproduzir() {
  if (emExecucao) return;
  emExecucao = true;
  ultimoFotograma = 0;
  atualizarBotao();
  pedidoFotograma = window.requestAnimationFrame(animar);
}

function pausar() {
  emExecucao = false;
  ultimoFotograma = 0;
  window.cancelAnimationFrame(pedidoFotograma);
  pedidoFotograma = null;
  atualizarBotao();
}

btnAnimacao.addEventListener('click', () => {
  if (emExecucao) {
    pausar();
  } else {
    reproduzir();
  }
});

btnReiniciar.addEventListener('click', () => {
  tempo = 0;
  ultimoFotograma = 0;
  desenhar();
  if (emExecucao) {
    window.cancelAnimationFrame(pedidoFotograma);
    pedidoFotograma = window.requestAnimationFrame(animar);
  }
});

inputVelocidade.addEventListener('input', () => {
  velocidade = Number(inputVelocidade.value);
  valorVelocidade.value = `${velocidade.toFixed(1).replace('.0', '')}×`;
  valorVelocidade.textContent = valorVelocidade.value;
});

window.addEventListener('resize', ajustarTela);
ajustarTela();
atualizarBotao();

if (emExecucao) {
  pedidoFotograma = window.requestAnimationFrame(animar);
}
