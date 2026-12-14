let number = document.querySelector("#number");
let increaseBtn = document.querySelector(".btn-increase");
let resetBtn = document.querySelector(".btn-reset");
let count = 0;

increaseBtn.addEventListener("click", () => {
    count++;
    number.innerHTML = count;
});

resetBtn.addEventListener("click", () => {
    count = 0;
    number.innerHTML = 0;
});