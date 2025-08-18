let container = document.querySelector("#container");

let e = function () {
    for (let i = 0; i < 16; i++) {
        let div = document.createElement("div");
        div.classList.add("verticalDiv");
        for (let j = 0; j < 16; j++) {
            let div2 = document.createElement("div");
            div2.textContent = "abra";
            div2.classList.add("horizontalDiv");
            div.appendChild(div2);
        }
        container.appendChild(div);
    }
}();