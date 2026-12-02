// 1. Agarrar os elementos
const tela = document.getElementById('tela');
const ctx = tela.getContext('2d');

const inputLargura = document.getElementById('largura');
const inputRotacao = document.getElementById('rotacao');
const inputCor = document.getElementById('cor');

// 2. Função que desenha tudo
function desenhar() {
  const largura = Number(inputLargura.value);
  const rotacao = Number(inputRotacao.value);
  const cor = inputCor.value;

  // Converter graus em radianos (o canvas só percebe radianos)
  const angulo = rotacao * Math.PI / 180;

  // Centro do quadrado (o ponto à volta do qual vai rodar)
  const cx = 250;
  const cy = 200;

  ctx.clearRect(0, 0, tela.width, tela.height);

  ctx.save();                 // guarda o estado "normal"
  ctx.translate(cx, cy);      // move a origem para o centro
  ctx.rotate(angulo);         // roda o sistema de coordenadas

  ctx.fillStyle = cor;
  ctx.fillRect(-largura / 2, -largura / 2, largura, largura);

  ctx.restore();              // volta ao estado "normal"
}
// 3. Reagir quando o utilizador mexe nos controlos
inputLargura.addEventListener('input', desenhar);
inputRotacao.addEventListener('input', desenhar);
inputCor.addEventListener('input', desenhar);

// 4. Desenho inicial
desenhar();