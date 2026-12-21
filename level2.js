const timer = document.querySelector("#timer");

let time = 30;

if (timer) {
    const interval = setInterval(function () {
        time--;
        timer.textContent = Math.max(time, 0);

        if (time <= 0) {
            clearInterval(interval);
        }
    }, 1000);
}
