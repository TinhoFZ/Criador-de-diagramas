const createButton = document.querySelector('#box-create_button');
const widthInput = document.querySelector('#box-create_width-input');
const heightInput = document.querySelector('#box-create_height-input');
const colorInput = document.querySelector('#box-create_color-input');
const borderCheckbox = document.querySelector('#box-create_border-checkbox')
const createForm = document.querySelector('#box-create_form');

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

function renderBox(boxElement) {
    
    const boxDiv = document.createElement('div');
    
    boxDiv.dataset.id = boxElement.id;
    boxDiv.classList.add('box-area_box');

    boxDiv.style.width = boxElement.width;
    boxDiv.style.height = boxElement.height;
    boxDiv.style.backgroundColor = boxElement.color;

    if(boxElement.border) {
        boxDiv.style.border = 'solid black 2px'
    }

    createOptionDiv(boxDiv);
    createNameP(boxDiv);

    document.querySelector('#box-area').appendChild(boxDiv);
}

function createOptionDiv(boxElement) {
    const optionDiv = document.createElement('div');
    optionDiv.classList.add('box-area_option-div');
    optionDiv.innerText = '^';
    optionDiv.style.userSelect = 'none';
    
    boxElement.appendChild(optionDiv);
    
    return boxElement;
}

function createNameP(boxElement) {
    const textDiv = document.createElement('p');
    textDiv.classList.add('box-area_name-p');

    boxElement.appendChild(textDiv);

    return boxElement;
}

createForm.addEventListener('submit', (event) => { 
    event.preventDefault(); 

    createBoxData(widthInput.value, heightInput.value, colorInput.value, borderCheckbox.checked);
});