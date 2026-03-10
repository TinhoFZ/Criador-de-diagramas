let panX = 0;
let panY = 0;
let zoom = 1;


boxAreaView.addEventListener('wheel', (event) => {
    if(event.target === boxAreaView) {
        if(event.ctrlKey){
            if(zoom > 0.3) {
                zoom += event.deltaY * 0.002;
            } else if(event.deltaY > 0) {
                zoom += event.deltaY * 0.002;                    
            }
        } else {
            panX += event.deltaX * -1;
            panY += event.deltaY * -1;
        }

        boxAreaView.style.transformOrigin = `${event.clientX}px ${event.clientY}px`
        boxAreaView.style.transform = `scale(${zoom}) translate(${panX}px, ${panY}px)`;
    }
});