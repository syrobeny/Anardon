const message = document.querySelector("#message");
const resultbutton = document.querySelector(".showresult1");
const state = 0;
const timer = document.querySelector("#timer");
const button = document.querySelector("#start");
const img = document.querySelector("#img");

let time = 30;
let interval;

document.addEventListener("DOMContentLoaded", function() {

    const timer = document.querySelector("#timer");

    const interval = setInterval(function() {

        time--;
        timer.textContent = time;

        if (time <= 0) {
            clearInterval(interval);
        }

    }, 1000);

});


resultbutton.addEventListener("click", function() {
    if (state === 0) {

        message.style.display = "block";
        resultbutton.textContent = "مرحله بعدی";
        state = 1;
    } else if (state === 1) {
        window.location.href = "level2.html";
    }
});
