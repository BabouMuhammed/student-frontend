const burger = document.getElementById("burger");
const pizza = document.getElementById("pizza");
const juice = document.getElementById("juice");

const calcBtn = document.getElementById("calcBtn");
const result = document.getElementById("result");

calcBtn.addEventListener("click", function () {
    let total = 0;

    if (burger.checked) {
        total += 200;
    }

    if (pizza.checked) {
        total += 350;
    }

    if (juice.checked) {
        total += 100;
    }

    if (total === 0) {
        result.textContent = "No items selected.";
    } else {
        result.textContent = "Your total is: " + total + " GMD";
    }
});
