let boxes = document.querySelectorAll(".cell");
let chanceo = true;
let winningListIs = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
boxes.forEach(ele => {
    ele.addEventListener("click", () => {
        if (chanceo) {
            ele.innerText = "X"
            chanceo = false;
        } else {
            ele.innerText = "O"
            chanceo = true;
        }
        ele.disabled = true
        checkWinner();
    })
})
let checkWinner = () => {
    winningListIs.forEach(el => {
        let pos1 = boxes[el[0]].innerText;
        let pos2 = boxes[el[1]].innerText;
        let pos3 = boxes[el[2]].innerText;
        if (pos1 != "" && pos2 != "" && pos3 != "") {
            if (pos1 == pos2 && pos2 == pos3) {
                let pera = document.createElement("p");
                pera.setAttribute("class","pera")
                pera.innerText = `winner is ${pos1}`
                document.querySelector("body").append(pera)
                for (let box of boxes) {
                    box.disabled = true;
                }
            }
        }
    })
}