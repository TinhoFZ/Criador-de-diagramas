const createButton = document.querySelector('#box-create_button');
const widthInput = document.querySelector('#box-create_width-input');
const heightInput = document.querySelector('#box-create_height-input');
const colorInput = document.querySelector('#box-create_color-input');
const borderCheckbox = document.querySelector('#box-create_border-checkbox')
const createForm = document.querySelector('#box-create_form');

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

    document.querySelector('#box-area').appendChild(boxDiv);
});