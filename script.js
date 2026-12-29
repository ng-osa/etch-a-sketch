let padSize = 600;
const container = document.querySelector(".container");
container.setAttribute("style", `width: ${padSize}px; height: ${padSize}px`);

let boxNumbers = 16;

for (let i = 0; i < (boxNumbers**2); i++) {
  const grid = document.createElement("div");
  grid.setAttribute("class", "box");
  grid.setAttribute("style",
    `width: ${padSize/boxNumbers}px; height: ${padSize/boxNumbers}px`);
  container.appendChild(grid); 
}

const box = document.querySelectorAll(".box");

box.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    item.style.backgroundColor = "black";
    console.log("Hi bro");
  });
});