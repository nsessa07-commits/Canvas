// 1. Agarrar elementos
const area = document.getElementById('areaAssinatura');
const ctxA = area.getContext('2d');

// 2. Estilo do traço
ctxA.lineWidth = 3;
ctxA.lineCap = 'round';     // pontas arredondadas
ctxA.lineJoin = 'round';    // curvas suaves
ctxA.strokeStyle = '#2B2622';

// 3. Estado
let desenhando = false;

// 4. Converter posição do evento em posição dentro do canvas
function posicao(evento) {
  const caixa = area.getBoundingClientRect();
  const escalaX = area.width / caixa.width;
  const escalaY = area.height / caixa.height;

  return {
    x: (evento.clientX - caixa.left) * escalaX,
    y: (evento.clientY - caixa.top) * escalaY
  };
}

// 5. Começar a desenhar
function comecar(evento) {
  desenhando = true;
  const p = posicao(evento);
  ctxA.beginPath();
  ctxA.moveTo(p.x, p.y);
}

// 6. Desenhar enquanto move
function mover(evento) {
  if (!desenhando) return;
  const p = posicao(evento);
  ctxA.lineTo(p.x, p.y);
  ctxA.stroke();
}

// 7. Parar
function parar() {
  desenhando = false;
}

// 8. Ligar os eventos (Pointer Events: rato, toque e caneta)
area.addEventListener('pointerdown', comecar);
area.addEventListener('pointermove', mover);
area.addEventListener('pointerup', parar);
area.addEventListener('pointerleave', parar);
area.addEventListener('pointercancel', parar);



// 9. Botão Limpar
const btnLimpar = document.getElementById('btnLimpar');

btnLimpar.addEventListener('click', () => {
  ctxA.clearRect(0, 0, area.width, area.height);
});





// 10. Botão Baixar PNG
const btnBaixar = document.getElementById('btnBaixar');

btnBaixar.addEventListener('click', () => {
  const imagem = area.toDataURL('image/png');

  const link = document.createElement('a');
  link.href = imagem;
  link.download = 'assinatura.png';
  link.click();
});