let padSize = 600;
const container = document.querySelector(".container");
container.setAttribute("style", `width: ${padSize}px; height: ${padSize}px`);

const gridBtn = document.querySelector("button");

let currentColor = "black";

function makeGrid(boxNumbers=16) {
  for (let i = 0; i < (boxNumbers**2); i++) {
    const grid = document.createElement("div");
    grid.setAttribute("class", "box");
    grid.setAttribute("style",
      `width: ${padSize/boxNumbers}px; height: ${padSize/boxNumbers}px`);
    container.appendChild(grid); 
  }

  // Style the box
  const box = document.querySelectorAll(".box");

  box.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      if (currentColor === "random") {
        item.style.backgroundColor = randomColor();
      } else {
        item.style.backgroundColor = currentColor;
      }
    });
  });
}

makeGrid();

// Edit the grid.
gridBtn.addEventListener("click", () => {
  const box = document.querySelectorAll(".box");

  let newGrid = prompt("Enter the number of squares per side (1 - 100):", "16");

  let newGridNum = Number(newGrid);

  if (newGrid === null) {
    return
  } else if ((Number.isInteger(newGridNum)) === false) {
    alert("Invalid input");
  } else if (newGridNum > 100 || newGridNum < 1) {
    alert("Invalid size");
  } else if (newGridNum === null) {
    alert("Uhm");
  } else {
    box.forEach((item) => {
      item.parentNode.removeChild(item);
    });
    makeGrid(newGridNum);
  }
});

// Clear the current grid.
const clearBtn = document.querySelector("#clear");
clearBtn.addEventListener("click", () => {
  const box = document.querySelectorAll(".box");

  let gridLength = Math.sqrt(box.length);

  box.forEach((item) => {
    item.parentNode.removeChild(item);
  });
  makeGrid(gridLength);
});

// Rainbow button.
const rnbBtn = document.querySelector("#rainbow");
rnbBtn.addEventListener("click", () => {
  currentColor = "random";
});

function randomColor() {
  let rando1 = Math.floor(Math.random() * 256);
  let rando2 = Math.floor(Math.random() * 256);
  let rando3 = Math.floor(Math.random() * 256);
  let randoRGB = `rgb(${rando1}, ${rando2}, ${rando3})`
  return randoRGB;
}

// Solid button.
const solidBtn = document.querySelector("#solid");
solidBtn.addEventListener("click", () => {
  currentColor = "black";
});
