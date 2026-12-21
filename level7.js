const message = document.querySelector("#message");
const resultButton = document.querySelector(".showresult1");
const timer = document.querySelector("#timer");
const image = document.querySelector("#img");

let time = 30;
let state = 0;

if (timer) {
    const interval = setInterval(function () {
        time--;
        timer.textContent = Math.max(time, 0);

        if (time <= 0) {
            clearInterval(interval);
            if (image) {
                image.style.display = "none";
            }
        }
    }, 1000);
}

if (resultButton && message) {
    resultButton.addEventListener("click", function () {
        if (state === 0) {
            message.style.display = "block";
            resultButton.textContent = "مرحله بعدی";
            state = 1;
        } else {
            window.location.href = "level2.html";
        }
    });
}
