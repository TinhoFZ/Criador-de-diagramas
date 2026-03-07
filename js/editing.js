function enableInput(box) {
    const input = document.createElement('input');
    
    box.childNodes.forEach(element => {
        if(element.classList.contains('box-area_name-p')) {
            input.value = element.innerText;
            element.innerText = '';
        }
    });
    
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            box.childNodes.forEach(element => {
                if(element.classList.contains('box-area_name-p')) {
                    element.innerText = input.value;
                    input.remove();
                }
            });
        }
    })

    box.appendChild(input);
}

boxArea.addEventListener('dblclick', (e) => {
    if (e.target.classList.contains('box-area_box')) {
        enableInput(e.target);
    }
});