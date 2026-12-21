const timer = document.querySelector("#timer");
const correct = document.querySelector("#correct");
const answers = document.querySelectorAll(".answer");
const continueButton = document.querySelector("#continue");

let time = 30;
let interval;

if (timer) {
    interval = setInterval(function () {
        time--;
        timer.textContent = Math.max(time, 0);

        if (time <= 0) {
            clearInterval(interval);
        }
    }, 1000);
}

answers.forEach(function (answer) {
    answer.addEventListener("click", function () {
        if (answer !== correct) {
            return;
        }

        correct.classList.add("correct-answer");
        answers.forEach(function (button) {
            button.disabled = true;
        });

        if (continueButton) {
            continueButton.style.display = "block";
        }

        if (interval) {
            clearInterval(interval);
        }
    });
});

if (continueButton) {
    continueButton.addEventListener("click", function () {
        window.location.href = "level6.html";
    });
}
