function enableInput(boxElement) {
    const input = document.createElement('input');
    
    boxElement.childNodes.forEach(element => {
        if(element.classList.contains('box-area-name-p')) {
            input.value = element.innerText;
            element.innerText = '';
        }
    });
    
    input.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {

            const boxData = boxes.find((object) => object.id === boxElement.dataset.id); 
            boxData.text = input.value;

            boxElement.childNodes.forEach(element => {
                if(element.classList.contains('box-area-name-p')) {
                    element.innerText = boxData.text;
                    input.remove();
                }
            })
        }
    });
    boxElement.appendChild(input);
}

boxAreaView.addEventListener('dblclick', (event) => {
    if (event.target.classList.contains('box-area-box')) {
        enableInput(event.target);
    }
});