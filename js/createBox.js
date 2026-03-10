const createForm = document.querySelector('#box-create-form');
const widthInput = createForm.querySelector('#box-create-width-input');
const heightInput = createForm.querySelector('#box-create-height-input');
const colorInput = createForm.querySelector('#box-create-color-input');
const borderCheckbox = createForm.querySelector('#box-create-border-checkbox')

let boxes = [];


function createBoxData(width, height, color, border) {
    const box = {
        id: crypto.randomUUID(),
        x: 0,
        y: 0,
        width: width,
        height: height,
        color: color,
        border: border,
        text: ""
    }

    boxes.push(box);
    renderBox(box);
}

function renderBox(boxData) {
    
    const boxDiv = document.createElement('div');
    
    boxDiv.dataset.id = boxData.id;
    boxDiv.classList.add('box-area-box');

    boxDiv.style.width = `${boxData.width}px`;
    boxDiv.style.height = `${boxData.height}px`;
    boxDiv.style.backgroundColor = boxData.color;

    if(boxData.border) {
        boxDiv.style.border = 'solid black 2px'
    }

    createOptionDiv(boxDiv);
    createNameP(boxDiv);

    document.querySelector('#box-area-view').appendChild(boxDiv);
}

function createOptionDiv(boxElement) {
    const optionDiv = document.createElement('div');
    optionDiv.classList.add('box-area-option-div');
    optionDiv.innerText = '^';
    optionDiv.style.userSelect = 'none';
    
    boxElement.appendChild(optionDiv);
    
    return boxElement;
}

function createNameP(boxElement) {
    const textDiv = document.createElement('p');
    textDiv.classList.add('box-area-name-p');

    boxElement.appendChild(textDiv);

    return boxElement;
}

createForm.addEventListener('submit', (event) => { 
    event.preventDefault(); 

    createBoxData(widthInput.value, heightInput.value, colorInput.value, borderCheckbox.checked);
});