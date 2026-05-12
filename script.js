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

player.addEventListener('mousedown', dragStart);
document.addEventListener('mousemove', drag);
document.addEventListener('mouseup', dragEnd);

function dragStart(e) {
  initialX = e.clientX - xOffset;
  initialY = e.clientY - yOffset;

  if (e.target.closest('.floating-player')) {
    isDragging = true;
    player.classList.add('dragging');
  }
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
  initialX = currentX;
  initialY = currentY;

  isDragging = false;
  player.classList.remove('dragging');
}