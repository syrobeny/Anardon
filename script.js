const button = document.querySelector(".start-button");
const level1 = "level1.html";

if (button) {
    button.addEventListener("click", function () {
        window.location.href = level1;
    });
}
