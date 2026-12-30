// Set the size of the grid
let padSize = 600;
const container = document.querySelector(".container");
container.setAttribute("style", `width: ${padSize}px; height: ${padSize}px`);

const gridBtn = document.querySelector("#edit");

const mode = document.querySelector("#mode");

const gridSize = document.querySelector("#gridSize");

// Behavior
let isMouseDown = false;
document.addEventListener("mouseup", () => {
  isMouseDown = false;
});

document.addEventListener("dragstart", (event) => {
  event.preventDefault();
});

let drawMode = "clickAndHold";

let currentColor = "black";

function makeGrid(boxNumbers=16) {
  container.replaceChildren();
  for (let i = 0; i < (boxNumbers**2); i++) {
    const grid = document.createElement("div");
    grid.setAttribute("class", "box");
    grid.setAttribute("style",
      `width: ${padSize/boxNumbers}px; height: ${padSize/boxNumbers}px`);
    grid.dataset.opacity = "0";
    container.appendChild(grid); 
  }

  // Style the box
  const box = document.querySelectorAll(".box");
  
  box.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      draw(item);
    });

    item.addEventListener("mousedown", () => {
      isMouseDown = true;
      draw(item);
    });
  });
}

makeGrid();

function draw(item) {
  if (drawMode === "hover") {
    if (currentColor === "grayscale") {
      item.style.backgroundColor = "black";

      let opacity = Number(item.dataset.opacity);
      opacity = Math.min(opacity + 0.1, 1);

      item.dataset.opacity = opacity;
      item.style.opacity = opacity;
    } else if (currentColor === "random") {
      item.style.opacity = "1";
      item.style.backgroundColor = randomColor();
    } else if (currentColor === "eraser" && isMouseDown === true) {
      item.style.removeProperty("background-color");
      item.style.opacity = "1";
      item.dataset.opacity = "0";
    } else if (currentColor === "eraser" && isMouseDown === false) {
      return
    } else {
      item.style.opacity = "1";
      item.style.backgroundColor = currentColor;
    }
  } else if (drawMode === "clickAndHold" && isMouseDown === true) {
    if (currentColor === "grayscale") {
      item.style.backgroundColor = "black";

      let opacity = Number(item.dataset.opacity);
      opacity = Math.min(opacity + 0.1, 1);

      item.dataset.opacity = opacity;
      item.style.opacity = opacity;
    } else if (currentColor === "random") {
      item.style.opacity = "1";
      item.style.backgroundColor = randomColor();
    } else if (currentColor === "eraser") {
      item.style.removeProperty("background-color");
      item.style.opacity = "1";
      item.dataset.opacity = "0";
    } else {
      item.style.opacity = "1";
      item.style.backgroundColor = currentColor;
    }
  };
};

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
    gridSize.textContent = `${newGridNum} x ${newGridNum}`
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
  mode.textContent = "Rainbow";
});

function randomColor() {
  let rando1 = Math.floor(Math.random() * 256);
  let rando2 = Math.floor(Math.random() * 256);
  let rando3 = Math.floor(Math.random() * 256);
  let randoRGB = `rgb(${rando1}, ${rando2}, ${rando3})`
  return randoRGB;
}

// Color picker
const colorPicker = document.querySelector("#colorPicker");
colorPicker.addEventListener("input", () => {
  currentColor = colorPicker.value;
  mode.textContent = "Solid";
});

// Solid button.
const solidBtn = document.querySelector("#solid");
solidBtn.addEventListener("click", () => {
  currentColor = colorPicker.value;
  mode.textContent = "Solid";
});

// Gray scale
const grayScaleBtn = document.querySelector("#gray");
grayScaleBtn.addEventListener("click", () => {
  currentColor = "grayscale";
  mode.textContent = "Gray scale";
});

// Eraser
const eraser = document.querySelector("#eraser");
eraser.addEventListener("click", () => {
  currentColor = "eraser";
  mode.textContent = "Eraser";
});

// The button that switches between click and hold and hover
const drawBtn = document.querySelector("#draw");
drawBtn.addEventListener("click", () => {
  if (drawBtn.textContent === "Click and hold") {
    drawMode = "hover";
    drawBtn.textContent = "Hover";
    drawBtn.style.backgroundColor = "rgb(37, 102, 102)";
  } else if (drawBtn.textContent === "Hover") {
    drawMode = "clickAndHold";
    drawBtn.textContent = "Click and hold";
    drawBtn.style.backgroundColor = "rgb(92, 92, 180)";
  }  
});
