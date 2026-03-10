const boxAreaView = document.querySelector('#box-area-view');

let offsetX, offsetY = 0;
let isDragging = false;

function grabBox(boxElement, mouse) {
    isDragging = true;

    const boxRect = boxElement.getBoundingClientRect();
    offsetX = mouse.clientX - boxRect.left;
    offsetY = mouse.clientY - boxRect.top;

    boxElement.style.zIndex += 1000;
    boxElement.style.cursor = "grabbing"
}

function moveBox(boxElement, mouse) {
    if (isDragging) {
        if(document.querySelector('#box-edit')) {
            document.querySelector('#box-edit').remove();
        }
        const boxData = boxes.find((object) => object.id === boxElement.dataset.id);
            const newX = mouse.clientX - offsetX;
            const newY = mouse.clientY - offsetY;

            const boxRect = boxElement.getBoundingClientRect();
            const boxAreaViewRect = boxAreaView.getBoundingClientRect();

            const rightLimit = boxAreaViewRect.width - boxRect.width;
            const bottomLimit = boxAreaViewRect.height - boxRect.height;

            newX > boxAreaViewRect.left && newX < rightLimit ? boxData.x = `${newX}px`: null;
            newY > boxAreaViewRect.top && newY < bottomLimit ? boxData.y = `${newY}px` : null;
            
            boxElement.style.left = boxData.x;
            boxElement.style.top = boxData.y;
    
    }
}

function dropBox(boxElement) {
    isDragging = false;
    boxElement.style.zIndex -= 1000;
    boxElement.style.cursor = "grab"
}


boxAreaView.addEventListener('mousedown', (event) => {
    if(event.target.classList.contains('box-area-box')) {
        grabBox(event.target, event);
    }
});

boxAreaView.addEventListener('mousemove', (event) => {
    if(event.target.classList.contains('box-area-box')) {
        moveBox(event.target, event);
    }
})

boxAreaView.addEventListener('mouseup', (event) => {
    if(event.target.classList.contains('box-area-box')) {
        dropBox(event.target);
    }
});