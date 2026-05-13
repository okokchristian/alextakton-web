const toggle = document.getElementById('playerToggle');
const expand = document.getElementById('playerExpand');
const player = document.querySelector('.floating-player');

/* abrir / cerrar */

toggle.addEventListener('click', () => {
  expand.classList.toggle('open');
});

/* draggable */

let isDragging = false;

let currentX;
let currentY;

let initialX;
let initialY;

let xOffset = 0;
let yOffset = 0;

player.addEventListener('pointerdown', dragStart);
document.addEventListener('pointermove', drag);
document.addEventListener('pointerup', dragEnd);

function dragStart(e) {
  initialX = e.clientX - xOffset;
  initialY = e.clientY - yOffset;

  isDragging = true;
  player.classList.add('dragging');
}

function drag(e) {
  if (!isDragging) return;

  e.preventDefault();

  currentX = e.clientX - initialX;
  currentY = e.clientY - initialY;

  xOffset = currentX;
  yOffset = currentY;

  player.style.transform =
    `translate(${currentX}px, ${currentY}px)`;
}

function dragEnd() {
  isDragging = false;
  player.classList.remove('dragging');
}