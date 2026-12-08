function  createGrid (size){
    const container = document.querySelector("#container");
    for(let i = 0; i < size*size; i++){
        const square = document.createElement('div');

        square.classList.add("square");
        square.style.width = `${960/size}px`;
        square.style.height = `${960/size}px`;

        square.addEventListener("mouseover", () => square.style.backgroundColor = "black");

        container.appendChild(square);
    }
    console.log(container.children.length);
}

createGrid(16);