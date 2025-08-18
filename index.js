let container = document.querySelector("#container");

let e = function (numberOfSquaresPerSide = 16) {
    if (numberOfSquaresPerSide > 100) return;
    container.textContent = "";
    container.style.setProperty("--numberOfSquaresPerSide", numberOfSquaresPerSide);
    for (let i = 0; i < numberOfSquaresPerSide; i++) {
        let div = document.createElement("div");
        div.classList.add("verticalDiv");
        for (let j = 0; j < numberOfSquaresPerSide; j++) {
            let div2 = document.createElement("div");
            // div2.textContent = "abra";
            div2.classList.add("horizontalDiv");
            div2.addEventListener("mouseover", () => div2.style.backgroundColor = "bisque");
            div.appendChild(div2);
        }
        container.appendChild(div);
    }
};

e();

let button = document.querySelector("#btn");
button.addEventListener("click", () => {
    let numberOfSquaresPerSide = prompt("the number of squares per side for the new grid");
    e(+numberOfSquaresPerSide);
})