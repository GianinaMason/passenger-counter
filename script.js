let countEl = document.getElementById("count-el");

console.log(countEl)

let count = 0
let incrementBtn = document.getElementById("increment-btn");

incrementBtn.addEventListener("click", increment);

function increment() {
    count = count + 1
    countEl.innerText = count
 
}