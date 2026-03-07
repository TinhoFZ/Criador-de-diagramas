const createButton = document.querySelector('#box-create_button');
const widthInput = document.querySelector('#box-create_width-input');
const heightInput = document.querySelector('#box-create_height-input');
const colorInput = document.querySelector('#box-create_color-input');
const borderCheckbox = document.querySelector('#box-create_border-checkbox')
const createForm = document.querySelector('#box-create_form');

function createOptionDiv(box) {
    const optionDiv = document.createElement('div');
    optionDiv.classList.add('box-area_option-div');
    optionDiv.innerText = '^';
    optionDiv.style.userSelect = 'none';
    
    box.appendChild(optionDiv);
    
    return box;
}

function createNameP(box) {
    const textDiv = document.createElement('p');
    textDiv.classList.add('box-area_name-p');

    box.appendChild(textDiv);

    return box;
}

createForm.addEventListener('submit', (e) => { 
    e.preventDefault(); 

    const boxDiv = document.createElement('div');
    boxDiv.classList.add('box-area_box');

    boxDiv.style.width = `${widthInput.value}px`;
    boxDiv.style.height = `${heightInput.value}px`;
    boxDiv.style.backgroundColor = colorInput.value;

    if(borderCheckbox.checked) {
        boxDiv.style.border = 'solid black 2px'
    }

    createOptionDiv(boxDiv);
    createNameP(boxDiv);

    document.querySelector('#box-area').appendChild(boxDiv);
});