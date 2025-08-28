const container = document.querySelector("#container");

function createGrid(size) {
    for (i = 0; i < (size * size); i++) {
        const square = document.createElement('div');
        square.setAttribute("class", "square");
        square.addEventListener("mouseover", () => 
        square.style.backgroundColor = "black");
        square.style.width = `${100 / size}%`;
        container.appendChild(square);
    }
}

createGrid(16);

function reset() {
    let input = prompt("Choose Size (under 100)");
    if (Number.isInteger(Number(input)) && Number(input) <= 100) {
        const squares = document.querySelectorAll('.square');
        squares.forEach(square => square.remove());
        createGrid(Number(input));
    } else {
        input = '';
        alert("Needs to be a number less than 100");
    }
}