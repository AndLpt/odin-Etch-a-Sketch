let container = document.querySelector("#container");

function randomNumber() {
    return Math.floor(Math.random() * 255);
}

let createGrid = function (numberOfSquaresPerSide = 16) {
    if (numberOfSquaresPerSide > 100) return;
    container.textContent = "";
    container.style.setProperty("--numberOfSquaresPerSide", numberOfSquaresPerSide);

    for (let i = 0; i < numberOfSquaresPerSide; i++) {
        let div = document.createElement("div");
        div.classList.add("verticalDiv");

        for (let j = 0; j < numberOfSquaresPerSide; j++) {
            let div2 = document.createElement("div");
            div2.classList.add("horizontalDiv");
            div2.addEventListener("mouseover", () => {
                const r = randomNumber();
                const g = randomNumber();
                const b = randomNumber();
                div2.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
            });
            
            div.appendChild(div2);
        }

        container.appendChild(div);
    }
};

createGrid();

let button = document.querySelector("#btn");
button.addEventListener("click", () => {
    let numberOfSquaresPerSide = prompt("the number of squares per side for the new grid");
    createGrid(+numberOfSquaresPerSide);
})