const boxArea = document.querySelector('#box-area');

let offsetX, offsetY = 0;
let isDragging = false;

function grabBox(box, mouse) {
    isDragging = true;

    const boxRect = box.getBoundingClientRect();
    offsetX = mouse.clientX - boxRect.left;
    offsetY = mouse.clientY - boxRect.top;

    box.style.zIndex += 1000;
    box.style.cursor = "grabbing"
}

function moveBox(box, mouse) {
    if (isDragging) {
        const newX = mouse.clientX - offsetX;
        const newY = mouse.clientY - offsetY;

        const boxRect = box.getBoundingClientRect();
        const boxAreaRect = boxArea.getBoundingClientRect();

        const rightLimit = boxAreaRect.width - boxRect.width;
        const bottomLimit = boxAreaRect.height - boxRect.height;

        newX > boxAreaRect.left && newX < rightLimit ? box.style.left = `${newX}px`: null;
        newY > boxAreaRect.top && newY < bottomLimit ? box.style.top = `${newY}px` : null;
    }
}

function dropBox(box) {
    isDragging = false;
    box.style.zIndex -= 1000;
    box.style.cursor = "grab"
}


boxArea.addEventListener('mousedown', (e) => {
    if(e.target.classList.contains('box-area_box')) {
        grabBox(e.target, e);
    }
});

boxArea.addEventListener('mousemove', (e) => {
    if(e.target.classList.contains('box-area_box')) {
        moveBox(e.target, e);
    }
})

boxArea.addEventListener('mouseup', (e) => {
    if(e.target.classList.contains('box-area_box')) {
        dropBox(e.target);
    }
});