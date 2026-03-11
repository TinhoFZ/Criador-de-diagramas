const boxAreaView = document.querySelector('#box-area-view');

let offsetX, offsetY = 0;
let isDragging = false;

function getContainerCoordinates(x, y) {
    const viewRect = boxAreaView.getBoundingClientRect();
    const elementX = x - viewRect.left;
    const elementY = y - viewRect.top;

    return { x: elementX, y: elementY};
}

function grabBox(boxElement, mouse) {
    isDragging = true;

    const boxRect = boxElement.getBoundingClientRect();
    
    const mouseXY = getContainerCoordinates(mouse.clientX, mouse.clientY);
    const boxXY = getContainerCoordinates(boxRect.left, boxRect.top)

    console.log(boxRect);
    offsetX = mouseXY.x - boxXY.x;
    offsetY = mouseXY.y - boxXY.y;

    boxElement.style.zIndex += 1000;
    boxElement.style.cursor = "grabbing"
}

function moveBox(boxElement, mouse) {
    if (isDragging) {
        if(document.querySelector('#box-edit')) {
            document.querySelector('#box-edit').remove();
        }
        const boxData = boxes.find((object) => object.id === boxElement.dataset.id);

            const mouseXY = getContainerCoordinates(mouse.clientX, mouse.clientY);

            const newX = mouseXY.x - offsetX;
            const newY = mouseXY.y - offsetY;

            const boxRect = boxElement.getBoundingClientRect();
            const boxAreaViewRect = boxAreaView.getBoundingClientRect();

            const rightLimit = boxAreaViewRect.width - boxRect.width;
            const bottomLimit = boxAreaViewRect.height - boxRect.height;

            console.log(newY);
            console.log(boxAreaViewRect.top);

            newX > 0 && newX < rightLimit ? boxData.x = `${newX}px`: null;
            newY > 0 && newY < bottomLimit ? boxData.y = `${newY}px` : null;
            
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
    console.log(event);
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