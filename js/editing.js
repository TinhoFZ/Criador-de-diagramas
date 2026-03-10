function createMenu(boxElement) {

    const boxData = boxes.find((object) => object.id === boxElement.dataset.id);

    const menuElements = `
        <form id="box-edit-form" type="submit">
            <input id="box-edit-width-input" type="number" placeholder="Box width (px)" value="${boxData.width}" required>
            
            <input id="box-edit-height-input" type="number" placeholder="Box height (px)" value="${boxData.heigth}" required>
            
            <label for="box-edit-color-input">Choose the color:</label>
            <input id="box-edit-color-input" type="color" value="${boxData.color}" required>
            <br>
            <label for="box-edit-border-checkbox">Has border:</label>
            <input id="box-edit-border-checkbox" type="checkbox" checked="${boxData.border}">
            <br>
            <button id="box-edit-button" type="submit">Atualizar</button>
        </form>`;

    const editMenu = document.createElement('div')
    editMenu.id = 'box-edit';
    editMenu.innerHTML = menuElements;

    const editForm = editMenu.querySelector('#box-edit-form');

    editForm.addEventListener('submit', (event) => { 
        event.preventDefault(); 

        editBox(editForm, boxElement, boxData);
    });

    const centerX = parseInt(boxData.x) + boxData.width / 2;
    const centerY = parseInt(boxData.y) + boxData.height / 2;

    placeMenu(editMenu, centerX, centerY);
}

function placeMenu(menu, x, y) {
    menu.style.top = `${y}px`;
    menu.style.left = `${x}px`;
    boxAreaView.appendChild(menu);
}

function editBox(form, boxElement, boxData) {
    const newWidthInput = form.querySelector('#box-edit-width-input');
    const newHeightInput = form.querySelector('#box-edit-height-input');
    const newColorInput = form.querySelector('#box-edit-color-input');
    const newBorderCheckbox = form.querySelector('#box-edit-border-checkbox');

    boxData.width = newWidthInput.value;
    boxData.height = newHeightInput.value;
    boxData.color = newColorInput.value;
    boxData.border = newBorderCheckbox.checked;    

    boxElement.style.width = `${boxData.width}px`;
    boxElement.style.height = `${boxData.height}px`;
    boxElement.style.backgroundColor = boxData.color;

    if(boxData.border) {
        boxElement.style.border = 'solid black 2px'
    }

    document.querySelector('#box-edit').remove();    
}

boxAreaView.addEventListener('click', (event) => {
    if(event.target.classList.contains('box-area-option-div')) {
        if(!document.querySelector('#box-edit')) {
            createMenu(event.target.parentElement);
        }
    }
});