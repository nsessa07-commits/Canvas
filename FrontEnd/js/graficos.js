const canvasBarras = document.getElementById('graficoBarras');
const ctxBarras = canvasBarras.getContext('2d');
const canvasCircular = document.getElementById('graficoCircular');
const ctxCircular = canvasCircular.getContext('2d');
const periodo = document.getElementById('periodo');
const botaoAtualizar = document.getElementById('btnAtualizar');

const cursos = ['Informática', 'Gestão', 'Direito', 'Design', 'Contabilidade'];
const dados = {
  atual: [16.8, 14.9, 15.7, 17.2, 13.8],
  anterior: [15.1, 14.2, 14.8, 16.1, 13.2]
};

const notas = [20, 35, 28, 17];
const classesNotas = ['Excelente', 'Bom', 'Suficiente', 'A melhorar'];
const cores = ['#FF6B6B', '#F4A261', '#4ECDC4', '#7B79D9'];

function desenharBarras(valores, progresso = 1) {
  const w = canvasBarras.width;
  const h = canvasBarras.height;
  const margem = { esquerda: 55, direita: 20, cima: 20, baixo: 55 };
  ctxBarras.clearRect(0, 0, w, h);

  ctxBarras.strokeStyle = '#EDE7DE';
  ctxBarras.fillStyle = '#948A80';
  ctxBarras.font = '12px Poppins, sans-serif';
  ctxBarras.textAlign = 'right';

  for (let i = 0; i <= 5; i++) {
    const y = margem.cima + (h - margem.cima - margem.baixo) * i / 5;
    ctxBarras.beginPath();
    ctxBarras.moveTo(margem.esquerda, y);
    ctxBarras.lineTo(w - margem.direita, y);
    ctxBarras.stroke();

    ctxBarras.fillText(String(20 - i * 4), margem.esquerda - 12, y + 4);
  }

  const larguraArea = w - margem.esquerda - margem.direita;
  const larguraBarra = Math.min(70, larguraArea / cursos.length * 0.58);

  cursos.forEach((curso, i) => {
    const xCentro = margem.esquerda + larguraArea * (i + 0.5) / cursos.length;
    const alturaMaxima = h - margem.cima - margem.baixo;
    const altura = alturaMaxima * (valores[i] / 20) * progresso;
    const x = xCentro - larguraBarra / 2;
    const y = h - margem.baixo - altura;

    ctxBarras.fillStyle = i === 3 ? '#FF6B6B' : '#F4A261';
    ctxBarras.beginPath();
    ctxBarras.roundRect(x, y, larguraBarra, altura, 8);
    ctxBarras.fill();

    ctxBarras.fillStyle = '#2B2622';
    ctxBarras.font = 'bold 13px Poppins, sans-serif';
    ctxBarras.textAlign = 'center';
    ctxBarras.fillText(valores[i].toFixed(1), xCentro, y - 8);

    ctxBarras.fillStyle = '#71675F';
    ctxBarras.font = '12px Poppins, sans-serif';
    ctxBarras.fillText(curso, xCentro, h - 20);
  });
}

function desenharCircular(progresso = 1) {
  const cx = canvasCircular.width / 2;
  const cy = canvasCircular.height / 2 - 8;
  const raioExterno = 112;
  const raioInterno = 68;
  ctxCircular.clearRect(0, 0, canvasCircular.width, canvasCircular.height);

  let anguloInicial = -Math.PI / 2;
  notas.forEach((valor, i) => {
    const anguloFinal = anguloInicial + (valor / 100) * Math.PI * 2 * progresso;
    ctxCircular.beginPath();
    ctxCircular.arc(cx, cy, raioExterno, anguloInicial, anguloFinal);
    ctxCircular.arc(cx, cy, raioInterno, anguloFinal, anguloInicial, true);
    ctxCircular.closePath();
    ctxCircular.fillStyle = cores[i];
    ctxCircular.fill();

    if (progresso === 1) anguloInicial = anguloInicial + (valor / 100) * Math.PI * 2;
  });

  ctxCircular.fillStyle = '#2B2622';
  ctxCircular.textAlign = 'center';
  ctxCircular.font = 'bold 28px Poppins, sans-serif';
  ctxCircular.fillText('100', cx, cy);
  ctxCircular.fillStyle = '#948A80';
  ctxCircular.font = '12px Poppins, sans-serif';
  ctxCircular.fillText('estudantes', cx, cy + 20);
}

function criarLegenda() {
  document.getElementById('legenda').innerHTML = notas.map((valor, i) => `
    <div class="item-legenda">
      <span class="ponto-legenda" style="background:${cores[i]}"></span>
      <span>${classesNotas[i]} · ${valor}%</span>
    </div>
  `).join('');
}

function animar() {
  const inicio = performance.now();
  const duracao = 700;

  function passo(agora) {
    const progresso = Math.min((agora - inicio) / duracao, 1);
    const suavizado = 1 - Math.pow(1 - progresso, 3);
    desenharBarras(dados[periodo.value], suavizado);
    desenharCircular(suavizado);
    if (progresso < 1) requestAnimationFrame(passo);
  }

  requestAnimationFrame(passo);
}

periodo.addEventListener('change', animar);

botaoAtualizar.addEventListener('click', () => {
  dados.atual = dados.atual.map(() => Number((13 + Math.random() * 5).toFixed(1)));
  dados.anterior = dados.anterior.map(() => Number((12 + Math.random() * 5).toFixed(1)));

  for (let i = 0; i < notas.length - 1; i++) {
    notas[i] = Math.round(15 + Math.random() * 25);
  }
  notas[0] = Math.max(notas[0], 12);
  notas[3] = 100 - notas[0] - notas[1] - notas[2];

  criarLegenda();
  animar();
});

criarLegenda();
animar();
