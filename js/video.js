"use strict";

const menuEl = document.querySelector(".menu");
const hamburgerMenu = document.querySelector("#hamburger-menu");
const closeMenu = document.querySelector("#close-menu");

hamburgerMenu.addEventListener("click", function () {
    menuEl.classList.toggle("open");
})

closeMenu.addEventListener("click", function () {
    menuEl.classList.remove("open");
})

const pauseButton = document.querySelector("#pauseButton");
const backgroundVideo = document.querySelector("#backgroundVideo");

pauseButton.addEventListener("click", function () {
    if (backgroundVideo.paused) {
        backgroundVideo.play();
        pauseButton.innerHTML = "Pausa";
    } else {
        backgroundVideo.pause();
        pauseButton.innerHTML = "Spela";
    }
});