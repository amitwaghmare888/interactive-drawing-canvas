const canvas = document.getElementById('drawing-board');
const ctx = canvas.getContext('2d');
const colorPicker = document.getElementById('color-picker');
const brushSize = document.getElementById('brush-size');
const sizeLabel = document.getElementById('size-label');
const clearBtn = document.getElementById('clear-btn');
const saveBtn = document.getElementById('save-btn');

let isDrawing = false;
let lastX = 0;
let lastY = 0;

function initCanvas() {
    const container = canvas.parentElement;
    canvas.width = container.clientWidth - 40;
    canvas.height = container.clientHeight - 40;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function getPos(e) {
    return { x: e.offsetX, y: e.offsetY };
}

window.addEventListener('resize', initCanvas);
initCanvas();

canvas.addEventListener('dblclick', (e) => {
    isDrawing = true;
    const pos = getPos(e);
    lastX = pos.x;
    lastY = pos.y;
});

canvas.addEventListener('click', () => {
    if (isDrawing) {
        isDrawing = false;
    }
});

canvas.addEventListener('mousemove', (e) => {
    if (!isDrawing) return;
    
    const pos = getPos(e);

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(pos.x, pos.y);
    
    ctx.strokeStyle = colorPicker.value;
    ctx.lineWidth = brushSize.value;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    ctx.stroke();
    
    lastX = pos.x;
    lastY = pos.y;
});

brushSize.addEventListener('input', (e) => {
    sizeLabel.textContent = `${e.target.value}px`;
});

clearBtn.addEventListener('click', () => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
});

saveBtn.addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = 'my-sketch.png';
    link.href = canvas.toDataURL();
    link.click();
});