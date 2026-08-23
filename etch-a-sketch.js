const container = document.querySelector(".container");

function getNumberOfSquaresPerSide() {
    let squareAmount = Number(prompt("Enter number of square per side for the new grid: "));

    if (!Number.isInteger(squareAmount)) {
        alert("Please enter a whole number.");
        return 1;
    }

    if (squareAmount > 100) {
        squareAmount = 100;
        alert("Max is 100");
    } else if (squareAmount <= 0) {
        squareAmount = 1;
        alert("Min is 1");
    }
    return squareAmount;
}

function removeGrid() {
    container.replaceChildren();
}

function createGrid() {
    removeGrid();

    const squareAmountPerSide = getNumberOfSquaresPerSide();
    const squareSize = 960 / squareAmountPerSide;

    for (let i = 0; i < squareAmountPerSide * squareAmountPerSide; i++) {
        const square = document.createElement("div");

        square.className = "square";
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        square.addEventListener("mouseenter", () => {
            square.style.backgroundColor = "black";
        })
        container.appendChild(square);
    }
}

const button = document.querySelector("#grid-size-button");
button.addEventListener("click", () => {
    createGrid();
});
