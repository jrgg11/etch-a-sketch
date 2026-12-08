const container = document.querySelector("#container");
function  createGrid (size){
    for(let i = 0; i < size*size; i++){
        const square = document.createElement('div');
        square.classList.add("square");
        square.style.width = `${960/size}px`;
        square.style.height = `${960/size}px`;

        container.appendChild(square);
    }
    console.log(container.children.length);
}
function randomColor(alpha){
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);

    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

container.addEventListener("mouseover", (event) =>{
    if(event.target.classList.contains("square")){
        const level = Math.min(Number(event.target.dataset.level || 0)+1, 10);
        event.target.dataset.level = level;
        event.target.style.backgroundColor = randomColor(level/10);
    }
});

const button = document.querySelector("#resize");
button.addEventListener("click", function(){
    let sizeOfGrid = Number(prompt("Number of squares per side?"));
    if(!Number.isInteger(sizeOfGrid) || sizeOfGrid > 100 || sizeOfGrid < 1){
        alert("Please enter a whole number between 1 and 100!");
        return;
    }
    container.replaceChildren();
    createGrid(sizeOfGrid);
})

createGrid(16);